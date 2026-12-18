"use client";

import chroma from "chroma-js";
import { Plus, Trash2, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { deleteNote, saveNote } from "./actions";

interface Note {
  id: number;
  title: string;
  description: string | null;
  color: string;
}

interface NotesBoardProps {
  initialNotes: Note[];
}

const noteColors = ["#fff0b7", "#ffc8c8", "#a7f3b0", "#171717"];

function getContrast(color: string) {
  const blackContrast = chroma.contrast(color, "#000000");
  const whiteContrast = chroma.contrast(color, "#ffffff");
  const ink = blackContrast >= whiteContrast ? "#000000" : "#ffffff";
  let low = 0;
  let high = 1;

  for (let step = 0; step < 16; step += 1) {
    const midpoint = (low + high) / 2;
    const candidate = chroma.mix(color, ink, midpoint).hex();

    if (chroma.contrast(color, candidate) >= 4.6) {
      high = midpoint;
    } else {
      low = midpoint;
    }
  }

  const textColor = chroma.mix(color, ink, high).hex();
  const ratio = chroma.contrast(color, textColor);

  return {
    textColor,
    lineColor: chroma.mix(color, textColor, 0.32).alpha(0.65).css(),
    ratio,
    rating: ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "Below AA",
  };
}

export default function NotesBoard({ initialNotes }: NotesBoardProps) {
  const [notes, setNotes] = useState(initialNotes);
  const boardRef = useRef<HTMLDivElement>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(noteColors[0]);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    boardRef.current
      ?.querySelectorAll<HTMLElement>("[data-note-card]")
      .forEach((card) => {
        if (card.dataset.rotationSet) return;

        card.style.transform = `rotate(${Math.random() * 4 - 2}deg)`;
        card.dataset.rotationSet = "true";
      });
  }, [notes]);

  function openNewNote() {
    setIsEditorOpen(true);
    setEditingNote(null);
    setTitle("");
    setDescription("");
    setColor(noteColors[0]);
    setError("");
  }

  function openNote(note: Note) {
    setIsEditorOpen(true);
    setEditingNote(note);
    setTitle(note.title);
    setDescription(note.description ?? "");
    setColor(note.color);
    setError("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const savedNote = await saveNote({
        id: editingNote?.id,
        title,
        description,
        color,
      });
      setNotes((currentNotes) => [
        savedNote,
        ...currentNotes.filter((note) => note.id !== savedNote.id),
      ]);
      setIsEditorOpen(false);
      setEditingNote(null);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Your note could not be saved. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!editingNote) return;

    setError("");
    setIsDeleting(true);

    try {
      await deleteNote(editingNote.id);
      setNotes((currentNotes) =>
        currentNotes.filter((note) => note.id !== editingNote.id),
      );
      setIsEditorOpen(false);
      setEditingNote(null);
    } catch {
      setError("Your note could not be deleted. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <section className="relative min-h-[calc(100vh-4.25rem)] px-4 py-8 sm:px-8">
      {notes.length ? (
        <div
          ref={boardRef}
          className="mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-5 pb-24 sm:justify-start"
        >
          {notes.map((note) => {
            const paper = getContrast(note.color);

            return (
              <article
                key={note.id}
                data-note-card
                className="group relative h-[229px] w-full max-w-[262px] overflow-hidden px-3 pt-2 shadow-[4px_5px_0px_rgba(0,0,0,0.22)] transition-transform hover:-translate-y-1 sm:w-[262px]"
                style={{
                  backgroundColor: note.color,
                  backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent 22px, ${paper.lineColor} 22px, ${paper.lineColor} 24px)`,
                  backgroundPosition: "0 10px",
                  color: paper.textColor,
                }}
              >
                <button
                  type="button"
                  onClick={() => openNote(note)}
                  className="absolute inset-0 z-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                  aria-label={`Edit note: ${note.title}`}
                />
                <div className="pointer-events-none relative z-10">
                  <h2 className="line-clamp-1 text-lg leading-6 font-semibold">
                    {note.title}
                  </h2>
                  {note.description ? (
                    <p className="line-clamp-7 whitespace-pre-wrap text-sm leading-6">
                      {note.description}
                    </p>
                  ) : (
                    <p className="text-sm leading-6 italic opacity-80">
                      No details yet
                    </p>
                  )}
                  <span className="sr-only">
                    Contrast ratio {paper.ratio.toFixed(2)} to 1, WCAG{" "}
                    {paper.rating}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center text-center">
          <div className="mb-4 rotate-2 bg-[#fff0b7] px-8 py-6 shadow-[4px_5px_0px_rgba(0,0,0,0.2)]">
            <h2 className="text-xl font-semibold">Your page is a blank slate</h2>
            <p className="mt-2 text-sm">Add a note and get your ideas down.</p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={openNewNote}
        className="fixed right-6 bottom-6 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#171717] text-white shadow-[0px_4px_0px_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 hover:bg-[#333] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] sm:right-8 sm:bottom-8"
        aria-label="Add note"
      >
        <Plus size={28} aria-hidden="true" />
      </button>

      {isEditorOpen && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/45 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isSaving && !isDeleting) {
              setIsEditorOpen(false);
              setEditingNote(null);
              setError("");
            }
          }}
        >
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg border-2 border-black/15 bg-[#f5f3f4] p-5 shadow-[7px_8px_0px_rgba(0,0,0,0.25)] sm:p-7"
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-editor-title"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 id="note-editor-title" className="text-xl font-semibold">
                {editingNote ? "Edit note" : "New note"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsEditorOpen(false);
                  setEditingNote(null);
                  setError("");
                }}
                className="rounded p-1 hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-label="Close note editor"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <label htmlFor="note-title" className="mb-1 block text-sm font-semibold">
              Title
            </label>
            <input
              id="note-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              required
              autoFocus
              className="mb-4 w-full border border-black/25 bg-white px-3 py-2 outline-offset-2 focus-visible:outline-2"
              placeholder="A thought to remember..."
            />

            <label
              htmlFor="note-description"
              className="mb-1 block text-sm font-semibold"
            >
              Note
            </label>
            <textarea
              id="note-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={5000}
              rows={6}
              className="mb-4 w-full resize-y border border-black/25 bg-white px-3 py-2 outline-offset-2 focus-visible:outline-2"
              placeholder="Write something down..."
            />

            <fieldset className="mb-4">
              <legend className="mb-2 text-sm font-semibold">Paper color</legend>
              <div className="flex flex-wrap items-center gap-3">
                {noteColors.map((noteColor) => (
                  <button
                    key={noteColor}
                    type="button"
                    onClick={() => setColor(noteColor)}
                    className="h-8 w-8 rounded-full border border-black/30 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ backgroundColor: noteColor }}
                    aria-label={`Choose ${noteColor} note color`}
                    aria-pressed={color.toLowerCase() === noteColor}
                  />
                ))}
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <span>Custom</span>
                  <input
                    type="color"
                    value={color}
                    onChange={(event) => setColor(event.target.value)}
                    aria-label="Choose custom note color"
                    className="h-9 w-12 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
            </fieldset>

            {error && (
              <p className="mb-4 text-sm font-semibold text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-3">
              <div>
                {editingNote && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={isSaving || isDeleting}
                    className="flex items-center gap-2 border border-red-700/40 px-3 py-2 text-sm text-red-800 hover:bg-red-100 disabled:opacity-60"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                )}
              </div>
              <button
                type="submit"
                disabled={isSaving || isDeleting}
                className="bg-[#171717] px-5 py-2 font-semibold text-white hover:bg-[#333] disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Save note"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
