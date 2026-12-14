"use client";

import chroma from "chroma-js";
import Link from "next/link";
import { usePathname } from "next/navigation";
import UserDropdown from "@/components/navigation/user-dropdown";
import { User } from "better-auth";

interface HeaderProps {
  baseColor?: string;
  title?: string;
  session: User;
}

export default function Header({
  baseColor = "#ffe169",
  title = "Scribble",
  session,
}: HeaderProps) {
  const headerBg = chroma(baseColor);
  const pathname = usePathname();

  const links = [
    { name: "Notes", path: "/app/notes" },
    { name: "Tasks", path: "/app/tasks" },
  ];

  return (
    <header
      style={{
        backgroundColor: headerBg.hex(),
      }}
      className="relative z-10 flex w-full flex-1 items-center p-4 shadow-[0px_5px_0px_rgba(0,0,0,0.2)] 2xl:px-0"
    >
      <nav className="max-w-8xl mx-auto flex w-full items-center justify-between">
        <h1 className="text-xl font-semibold tracking-wide text-shadow-[1px_1px_0px_rgba(0,0,0,0.2)] lg:text-2xl">
          {title}
        </h1>
        <div className="hidden gap-4 text-lg font-semibold text-shadow-[1px_1px_0px_rgba(0,0,0,0.2)] sm:flex">
          <Link
            href="/app/notes"
            className={
              "underline active:translate-y-px" +
              " " +
              (pathname !== "/app/notes" ? "opacity-65" : "")
            }
          >
            Notes
          </Link>
          <span>•</span>
          <Link
            href="/app/tasks"
            className={
              "underline active:translate-y-px" +
              " " +
              (pathname !== "/app/tasks" ? "opacity-65" : "")
            }
          >
            Tasks
          </Link>
        </div>
        <div className="flex items-center gap-4">
          {links.map(
            (link) =>
              pathname !== link.path && (
                <Link
                  href={link.path}
                  key={link.path}
                  className="text-base font-semibold underline text-shadow-[1px_1px_0px_rgba(0,0,0,0.2)] active:translate-y-px sm:hidden"
                >
                  {link.name}
                </Link>
              ),
          )}
          <UserDropdown
            name={session.name}
            email={session.email}
            image={session.image!}
          />
        </div>
      </nav>
    </header>
  );
}
