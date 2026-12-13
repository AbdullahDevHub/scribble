"use client";

import { LoaderIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function AppLoading() {
  const loadingTexts = [
    "Fetching Details...",
    "Getting app ready...",
    "Hold on...",
  ];

  const [currentText, setCurrentText] = useState(0);

  useEffect(() => {
    const numberInterval = setInterval(() => {
      const number = (currentText + 1) % 3;
      setCurrentText(number);
    }, 2000);

    return () => clearInterval(numberInterval);
  });

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-2 text-lg font-semibold">
      <div>
        <LoaderIcon size={28} className="animate-spin" />
      </div>
      <h2>{loadingTexts[currentText]}</h2>
    </div>
  );
}
