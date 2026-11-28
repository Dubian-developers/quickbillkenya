"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, RotateCcw, Settings } from "lucide-react";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { STORAGE_PREFIX } from "@/hooks/useData";
import { initials } from "@/lib/utils";

const PROFILE = { name: "Wanjiru Kamau", business: "Kamau & Associates" };

export function UserMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useOutsideClick(ref, () => setOpen(false), open);

  const resetDemoData = () => {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith(STORAGE_PREFIX))
      .forEach((key) => window.localStorage.removeItem(key));
    window.location.reload();
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Account menu"
        className="flex h-10 items-center gap-2 rounded-lg pl-1 pr-2 hover:bg-surface"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
          {initials(PROFILE.name)}
        </span>
        <span className="hidden text-left leading-tight md:block">
          <span className="block text-sm font-semibold text-ink-900">{PROFILE.name}</span>
          <span className="block text-xs text-ink-500">{PROFILE.business}</span>
        </span>
        <ChevronDown className="hidden h-4 w-4 text-ink-400 md:block" aria-hidden />
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-64 rounded-xl border border-line bg-white p-2 shadow-pop">
          <div className="px-3 py-2">
            <p className="text-sm font-semibold text-ink-900">{PROFILE.name}</p>
            <p className="text-xs text-ink-500">{PROFILE.business}</p>
          </div>
          <div className="my-1 border-t border-line" />
          <Link href="/settings" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink-800 hover:bg-surface">
            <Settings className="h-4 w-4 text-ink-400" aria-hidden /> Business settings
          </Link>
          <button onClick={resetDemoData} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink-800 hover:bg-surface">
            <RotateCcw className="h-4 w-4 text-ink-400" aria-hidden /> Reset demo data
          </button>
        </div>
      )}
    </div>
  );
}
