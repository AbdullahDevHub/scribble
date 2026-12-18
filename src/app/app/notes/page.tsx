import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import NotesBoard from "./NotesBoard";
import { auth } from "@/server/auth";
import { db } from "@/server";
import { notes } from "@/server/schema";

export default async function NotesPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) redirect("/");

  const userNotes = await db
    .select({
      id: notes.id,
      title: notes.title,
      description: notes.description,
      color: notes.color,
    })
    .from(notes)
    .where(eq(notes.userID, session.user.id))
    .orderBy(desc(notes.id));

  return <NotesBoard initialNotes={userNotes} />;
}
