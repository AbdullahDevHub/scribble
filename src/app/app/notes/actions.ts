"use server";

import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { notes } from "@/server/schema";

interface NoteInput {
  id?: number;
  title: string;
  description: string;
  color: string;
}

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("You must be signed in to manage notes.");
  return session.user.id;
}

function validateNote(input: NoteInput) {
  if (typeof input.title !== "string" || !input.title.trim()) {
    throw new Error("Add a title to your note.");
  }
  if (input.title.trim().length > 120) {
    throw new Error("Note titles must be 120 characters or fewer.");
  }
  if (typeof input.description !== "string" || input.description.length > 5000) {
    throw new Error("Note content must be 5,000 characters or fewer.");
  }
  if (typeof input.color !== "string" || !/^#[\da-f]{6}$/i.test(input.color)) {
    throw new Error("Choose a valid note color.");
  }
}

export async function saveNote(input: NoteInput) {
  const userId = await getUserId();
  validateNote(input);

  if (input.id !== undefined) {
    if (!Number.isSafeInteger(input.id) || input.id < 1) {
      throw new Error("This note could not be found.");
    }

    const [updatedNote] = await db
      .update(notes)
      .set({
        title: input.title.trim(),
        description: input.description.trim() || null,
        color: input.color,
      })
      .where(and(eq(notes.id, input.id), eq(notes.userID, userId)))
      .returning({
        id: notes.id,
        title: notes.title,
        description: notes.description,
        color: notes.color,
      });

    if (!updatedNote) throw new Error("This note could not be found.");
    return updatedNote;
  }

  const [createdNote] = await db
    .insert(notes)
    .values({
      userID: userId,
      title: input.title.trim(),
      description: input.description.trim() || null,
      color: input.color,
    })
    .returning({
      id: notes.id,
      title: notes.title,
      description: notes.description,
      color: notes.color,
    });

  if (!createdNote) throw new Error("Your note could not be saved.");
  return createdNote;
}

export async function deleteNote(id: number) {
  const userId = await getUserId();

  if (!Number.isSafeInteger(id) || id < 1) {
    throw new Error("This note could not be found.");
  }

  const [deletedNote] = await db
    .delete(notes)
    .where(and(eq(notes.id, id), eq(notes.userID, userId)))
    .returning({ id: notes.id });

  if (!deletedNote) throw new Error("This note could not be found.");
  return deletedNote.id;
}
