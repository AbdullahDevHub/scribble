"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function UserDropdown({
  name,
  image,
  email,
}: {
  name: string;
  email: string;
  image?: string;
}) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const router = useRouter();

  useEffect(() => {
    if (open) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }
  }, [open]);

  return (
    <div className="relative flex items-center">
      <button
        className="h-7 w-7 overflow-hidden rounded-full border-2 bg-white/50 object-none font-semibold shadow-[1px_2px_0px_rgba(0,0,0,0.25)] active:translate-x-px active:translate-y-0.5 active:shadow-[0px_0px_0px_rgba(0,0,0,0)] sm:h-8 sm:w-8"
        onClick={() => setOpen(!open)}
      >
        {image ? (
          <Image src={image} alt={name} width={36} height={36} />
        ) : (
          <span>{name.charAt(0).toUpperCase()}</span>
        )}
      </button>
      {open && (
        <div className="border-paper-pink absolute top-[120%] right-0 w-50 border-3 bg-white px-2 shadow-[4px_5px_0px_rgba(0,0,0,0.2)]">
          <div className="flex flex-col items-center pt-4">
            <div
              className="mb-1 flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 bg-white/50 object-none font-semibold"
              onClick={() => setOpen(!open)}
            >
              {image ? (
                <Image src={image} alt={name} width={36} height={36} />
              ) : (
                <span>{name.charAt(0).toUpperCase()}</span>
              )}
            </div>
            <h2 className="font-semibold">{name}</h2>
            <p className="text-xs">{email}</p>
            <div className="bg-text/25 my-2 mb-3 h-px w-full" />
          </div>
          <div className="flex flex-col items-center pb-2">
            <button
              className="w-full border-2 border-red-300 bg-red-200 shadow-[2px_3px_0px_rgba(0,0,0,0.15)] active:translate-x-px active:translate-y-0.5 active:shadow-[1px_1px_0px_rgba(0,0,0,0.15)]"
              disabled={signingOut}
              onClick={async () => {
                setSigningOut(true);
                await signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      router.push("/");
                    },
                  },
                });
              }}
            >
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      )}
      <div
        className={
          "fixed top-0 left-0 -z-1 h-full w-full bg-black duration-200" +
          " " +
          (open
            ? " pointer-events-auto cursor-pointer opacity-35"
            : "pointer-events-none opacity-0")
        }
        onClick={() => setOpen(false)}
      />
    </div>
  );
}
