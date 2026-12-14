"use client";

import { LoaderIcon } from "lucide-react";

export default function AppLoading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-2 text-lg font-semibold">
      <div>
        <LoaderIcon size={28} className="animate-spin" />
      </div>
      <h2>Fetching Details...</h2>
    </div>
  );
}
