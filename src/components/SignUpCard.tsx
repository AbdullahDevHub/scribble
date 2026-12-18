"use client";

import chroma from "chroma-js";
import { signIn } from "@/lib/auth-client";
import { useState } from "react";

interface SignUpCardProps {
  baseColor?: string;
}

export default function SignUpCard({ baseColor = "#ffe169" }: SignUpCardProps) {
  const accent = chroma(baseColor);
  const borderColor = accent.darken(1.6).desaturate(0.8).hex();
  const cardBg = chroma("#f5f5f5").hex();
  const cardShadow = chroma("#18181b").alpha(0.25).css();

  const [signing, setSigning] = useState(false);

  return (
    <div
      style={{
        backgroundColor: cardBg,
        borderColor: borderColor,
        boxShadow: `4px 5px 0px ${cardShadow}`,
      }}
      className="w-full max-w-md border-2"
    >
      <div
        style={{
          backgroundColor: accent.hex(),
          borderBottomColor: borderColor,
        }}
        className="border-b-2 px-4 py-2 shadow-[0px_2px_0px_rgba(0,0,0,0.2)]"
      >
        <h2 className="text-lg font-semibold opacity-80">Sign up</h2>
      </div>

      <div className="flex items-center justify-center px-4 py-12">
        <button
          type="button"
          disabled={signing}
          onClick={async () => {
            setSigning(true);
            await signIn.social({
              provider: "github",
              callbackURL: process.env.NEXT_PUBLIC_FRONTEND_URL + "/app/notes",
            });
          }}
          style={{
            backgroundColor: accent.hex(),
            borderColor: borderColor,
          }}

          className="w-50 border-2 py-2 text-sm font-semibold shadow-[1px_2px_0px_rgba(0,0,0,0.25)] active:translate-x-px active:translate-y-px active:shadow-[0px_1px_0px_rgba(0,0,0,0.25)] sm:w-55 sm:text-base"
        >
          <span className="opacity-80">
            {signing ? "Signing in..." : "Continue with GitHub"}
          </span>
        </button>
      </div>
    </div>
  );
}
