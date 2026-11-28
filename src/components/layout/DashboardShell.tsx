"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { STORAGE_PREFIX } from "@/hooks/useData";
import { cn } from "@/lib/utils";
import { Sidebar, SIDEBAR_WIDTH } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ShellContext, type ShellState } from "./shell-context";

/** Reusable dashboard layout: sidebar + top navigation + page container. */
export function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed, ready] = useLocalStorage<boolean>(`${STORAGE_PREFIX}sidebar-collapsed`, false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer after navigating.
  useEffect(() => setMobileOpen(false), [pathname]);

  // Lock page scroll and listen for Escape while the drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMobileOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const toggleCollapsed = useCallback(() => setCollapsed((c) => !c), [setCollapsed]);
  const openMobile = useCallback(() => setMobileOpen(true), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const value = useMemo<ShellState>(
    () => ({ collapsed, toggleCollapsed, mobileOpen, openMobile, closeMobile }),
    [collapsed, toggleCollapsed, mobileOpen, openMobile, closeMobile],
  );

  return (
    <ShellContext.Provider value={value}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-pop">
        Skip to content
      </a>
      <Sidebar animate={ready} />
      <div className={cn("min-h-screen", ready && "lg:transition-[padding] lg:duration-200", collapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.expanded)}>
        <Topbar />
        <main id="main" className="mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </ShellContext.Provider>
  );
}
