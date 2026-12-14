import SignUpCard from "@/components/SignUpCard";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth";
import { headers } from "next/headers";

export const instant = false;

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) redirect("/app");

  return (
    <div className="relative min-h-screen">
      <main className="max-w-8xl mx-auto flex min-h-screen items-center justify-center px-4 2xl:px-0">
        <SignUpCard />
      </main>
    </div>
  );
}
