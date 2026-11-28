"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { SAMPLE_NOTIFICATIONS } from "@/data/notifications";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { STORAGE_PREFIX } from "@/hooks/useData";
import { cn } from "@/lib/utils";

export function NotificationsMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useLocalStorage<string[]>(`${STORAGE_PREFIX}notifications-read`, []);
  useOutsideClick(ref, () => setOpen(false), open);

  const unread = SAMPLE_NOTIFICATIONS.filter((n) => !readIds.includes(n.id)).length;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-surface"
      >
        <Bell className="h-5 w-5" aria-hidden />
        {unread > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand-600" />}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-[340px] max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-white shadow-pop">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-sm font-semibold text-ink-900">Notifications</h2>
            <button
              onClick={() => setReadIds(SAMPLE_NOTIFICATIONS.map((n) => n.id))}
              disabled={unread === 0}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 disabled:text-ink-300"
            >
              <CheckCheck className="h-3.5 w-3.5" aria-hidden /> Mark all as read
            </button>
          </div>
          <ul className="max-h-80 divide-y divide-line overflow-y-auto">
            {SAMPLE_NOTIFICATIONS.map((n) => {
              const isUnread = !readIds.includes(n.id);
              return (
                <li key={n.id}>
                  <Link
                    href={n.href}
                    onClick={() => { setReadIds((prev) => (prev.includes(n.id) ? prev : [...prev, n.id])); setOpen(false); }}
                    className="flex gap-3 px-4 py-3 hover:bg-surface"
                  >
                    <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", isUnread ? "bg-brand-600" : "bg-transparent")} aria-hidden />
                    <span>
                      <span className={cn("block text-sm text-ink-900", isUnread ? "font-semibold" : "font-medium")}>{n.title}</span>
                      <span className="block text-sm text-ink-500">{n.detail}</span>
                      <span className="mt-1 block text-xs text-ink-400">{n.time}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
