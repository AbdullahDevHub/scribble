import { PropsWithChildren } from "react";
import Header from "@/components/Header";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth";
import { headers } from "next/headers";

export const instant = false;

export default async function AppLayout({ children }: PropsWithChildren) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/app");

  return (
    <div className="flex flex-col">
      <Header /> {children}
    </div>
  );
}
