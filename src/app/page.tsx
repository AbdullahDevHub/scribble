import SignUpCard from "@/components/SignUpCard";

export default async function Home() {
  return (
    <div className="bg-notebook relative min-h-screen">
      <main className="max-w-8xl mx-auto flex min-h-screen items-center justify-center px-4 2xl:px-0">
        <SignUpCard />
      </main>
    </div>
  );
}
