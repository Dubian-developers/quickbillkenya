"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, X } from "lucide-react";
import { NAV_ITEMS, isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { useShell } from "./shell-context";

export const SIDEBAR_WIDTH = { expanded: "lg:pl-[264px]", collapsed: "lg:pl-[76px]" };

function SidebarContent({ collapsed, onClose }: { collapsed: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const { toggleCollapsed } = useShell();

  return (
    <div className="flex h-full flex-col">
      <div className={cn("flex h-16 shrink-0 items-center border-b border-line", collapsed ? "justify-center px-2" : "justify-between px-5")}>
        <Logo compact={collapsed} />
        {onClose && (
          <button onClick={onClose} aria-label="Close menu" className="rounded-lg p-2 text-ink-500 hover:bg-surface">
            <X className="h-5 w-5" aria-hidden />
          </button>
        )}
      </div>

      <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative flex h-11 items-center gap-3 rounded-lg text-sm font-semibold transition-colors",
                collapsed ? "justify-center px-0" : "px-3",
                active ? "bg-brand-50 text-brand-700" : "text-ink-700 hover:bg-surface hover:text-ink-900",
              )}
            >
              <Icon className={cn("h-5 w-5 shrink-0", active ? "text-brand-600" : "text-ink-400 group-hover:text-ink-700")} aria-hidden />
              <span className={cn(collapsed && "sr-only")}>{label}</span>
              {collapsed && (
                <span className="pointer-events-none absolute left-full z-50 ml-3 whitespace-nowrap rounded-md bg-ink-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-pop transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-line p-3">
        {!collapsed && (
          <Link href="/settings" className="block rounded-lg border border-line bg-surface p-3 transition-colors hover:border-brand-200">
            <p className="text-sm font-semibold text-ink-900">VAT return due 20 Dec</p>
            <p className="mt-0.5 text-xs text-ink-500">Review your tax settings before filing.</p>
          </Link>
        )}
        {!onClose && (
          <button
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={cn(
              "flex h-10 w-full items-center gap-3 rounded-lg text-sm font-medium text-ink-500 transition-colors hover:bg-surface hover:text-ink-900",
              collapsed ? "justify-center" : "px-3",
            )}
          >
            {collapsed ? <ChevronsRight className="h-5 w-5" aria-hidden /> : <ChevronsLeft className="h-5 w-5" aria-hidden />}
            {!collapsed && "Collapse"}
          </button>
        )}
      </div>
    </div>
  );
}

export function Sidebar({ animate }: { animate: boolean }) {
  const { collapsed, mobileOpen, closeMobile } = useShell();

  return (
    <>
      {/* Desktop: fixed rail that expands or collapses */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden border-r border-line bg-white lg:block",
          animate && "transition-[width] duration-200",
          collapsed ? "w-[76px]" : "w-[264px]",
        )}
      >
        <SidebarContent collapsed={collapsed} />
      </aside>

      {/* Mobile and tablet: slide-over drawer */}
      <div className={cn("lg:hidden", !mobileOpen && "pointer-events-none")} aria-hidden={!mobileOpen}>
        <div
          onClick={closeMobile}
          className={cn("fixed inset-0 z-40 bg-ink-900/40 transition-opacity duration-200", mobileOpen ? "opacity-100" : "opacity-0")}
        />
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] border-r border-line bg-white shadow-pop transition-transform duration-200",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <SidebarContent collapsed={false} onClose={closeMobile} />
        </aside>
      </div>
    </>
  );
}
