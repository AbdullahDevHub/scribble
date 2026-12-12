import SignUpCard from "@/components/SignUpCard";
import { redirect } from "next/navigation";
import { checkAuthentication } from "@/actions/check-auth";

export const instant = false;

export default async function Home() {
  const authenticated = await checkAuthentication();

  if (authenticated) redirect("/app");

  return (
    <div className="relative min-h-screen">
      <main className="max-w-8xl mx-auto flex min-h-screen items-center justify-center px-4 2xl:px-0">
        <SignUpCard />
      </main>
    </div>
  );
}
