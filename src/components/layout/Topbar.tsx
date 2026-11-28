"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, PanelLeftClose, PanelLeftOpen, Plus, Search, X } from "lucide-react";
import { NAV_ITEMS, isActive } from "@/lib/nav";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { NotificationsMenu } from "./NotificationsMenu";
import { SearchBox } from "./SearchBox";
import { UserMenu } from "./UserMenu";
import { useShell } from "./shell-context";

export function Topbar() {
  const { collapsed, toggleCollapsed, openMobile } = useShell();
  const [mobileSearch, setMobileSearch] = useState(false);
  const pathname = usePathname();
  const current = NAV_ITEMS.find((item) => isActive(pathname, item.href));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        {/* Menu: opens drawer below lg, collapses rail on lg+ */}
        <button onClick={openMobile} aria-label="Open menu" className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-surface lg:hidden">
          <Menu className="h-5 w-5" aria-hidden />
        </button>
        <button
          onClick={toggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-surface lg:flex"
        >
          {collapsed ? <PanelLeftOpen className="h-5 w-5" aria-hidden /> : <PanelLeftClose className="h-5 w-5" aria-hidden />}
        </button>

        <div className="lg:hidden"><Logo compact /></div>
        {current && <p className="hidden text-sm font-semibold text-ink-900 sm:block lg:hidden">{current.label}</p>}

        <div className="mx-auto hidden w-full max-w-md md:block lg:mx-0 lg:max-w-lg">
          <SearchBox globalShortcut />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setMobileSearch((s) => !s)}
            aria-label={mobileSearch ? "Close search" : "Open search"}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-700 hover:bg-surface md:hidden"
          >
            {mobileSearch ? <X className="h-5 w-5" aria-hidden /> : <Search className="h-5 w-5" aria-hidden />}
          </button>
          <Button href="/create-invoice" icon={<Plus className="h-4 w-4" aria-hidden />} className="hidden sm:inline-flex">
            New invoice
          </Button>
          <NotificationsMenu />
          <UserMenu />
        </div>
      </div>

      {mobileSearch && (
        <div className="border-t border-line px-4 py-3 md:hidden">
          <SearchBox autoFocus />
        </div>
      )}
    </header>
  );
}
