"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-600 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:text-neutral-900"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to top
    </button>
  );
}
