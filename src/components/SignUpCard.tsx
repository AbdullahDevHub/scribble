"use client";

import chroma from "chroma-js";

interface SignUpCardProps {
  baseColor?: string;
  onGitHubClick?: () => void;
}

export default function SignUpCard({
  baseColor = "#ffe169",
  onGitHubClick,
}: SignUpCardProps) {
  const accent = chroma(baseColor);
  const borderColor = accent.darken(1.6).desaturate(0.8).hex();
  const cardBg = chroma("#f5f5f5").hex();
  const cardShadow = chroma("#18181b").alpha(0.18).css();
  const buttonShadow = accent.darken(1.8).desaturate(0.6).hex();
  const textColor =
    chroma.contrast(accent, "#18181b") >= 4.5 ? "#18181b" : "#ffffff";

  return (
    <div
      style={{
        backgroundColor: cardBg,
        borderColor: borderColor,
        boxShadow: `0 2px 4px ${cardShadow}`,
      }}
      className="w-full max-w-[304px] overflow-hidden border"
    >
      <div
        style={{
          backgroundColor: accent.hex(),
          borderBottomColor: borderColor,
          color: textColor,
        }}
        className="border-b px-6 py-1.5 text-base leading-5"
      >
        Sign up
      </div>

      <div className="flex items-center justify-center px-6 py-[38px]">
        <button
          type="button"
          onClick={onGitHubClick}
          style={{
            backgroundColor: accent.hex(),
            borderColor: borderColor,
            color: textColor,
            boxShadow: `0 2px 0 ${buttonShadow}`,
          }}
          className="cursor-pointer rounded-full border px-5 py-1.5 text-sm tracking-wide transition-transform active:translate-y-[1px]"
        >
          Continue with GitHub
        </button>
      </div>
    </div>
  );
}
