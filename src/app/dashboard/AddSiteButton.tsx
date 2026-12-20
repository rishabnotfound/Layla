"use client";
import { useState } from "react";
import { AddSiteModal } from "./AddSiteModal";

export default function AddSiteButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="glass-accent group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform duration-500 [transition-timing-function:cubic-bezier(0.3,1.6,0.4,1)] hover:scale-[1.04] active:scale-[0.97]"
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
        >
          <path d="M10 4v12M4 10h12" strokeLinecap="round" />
        </svg>
        Add site
      </button>
      <AddSiteModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
