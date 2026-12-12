import Header from "@/components/Header";
import SignUpCard from "@/components/SignUpCard";

export default async function Home() {
  return (
    <div className="relative min-h-screen bg-notebook">
      <Header />
      <main className="flex min-h-screen items-center justify-center px-4">
        <SignUpCard />
      </main>
    </div>
  );
}
