import { PropsWithChildren } from "react";
import Header from "@/components/Header";
import { checkAuthentication } from "@/actions/check-auth";
import { redirect } from "next/navigation";

export const instant = false;

export default async function AppLayout({ children }: PropsWithChildren) {
  const authenticated = await checkAuthentication();

  if (!authenticated) redirect("/");

  return (
    <div className="flex flex-col">
      <Header /> {children}
    </div>
  );
}
