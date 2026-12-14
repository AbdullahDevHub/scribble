import { PropsWithChildren } from "react";
import Header from "@/components/navigation/Header";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth";
import { headers } from "next/headers";

export const instant = false;

export default async function AppLayout({ children }: PropsWithChildren) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/");

  return (
    <div className="flex flex-col">
      <Header session={session.user} />
      <main className="max-w-8xl mx-auto w-full flex-1 px-4 2xl:px-0">
        {children}
      </main>
    </div>
  );
}
