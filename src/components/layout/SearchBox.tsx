"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Search, Users, type LucideIcon } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";
import { useCustomers, useInvoices } from "@/hooks/useData";
import { cn } from "@/lib/utils";
import { useOutsideClick } from "@/hooks/useOutsideClick";

interface Result {
  id: string;
  label: string;
  hint: string;
  href: string;
  icon: LucideIcon;
  group: string;
}

export function SearchBox({ globalShortcut = false, autoFocus = false }: { globalShortcut?: boolean; autoFocus?: boolean }) {
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [invoices] = useInvoices();
  const [customers] = useCustomers();

  useOutsideClick(wrapperRef, () => setOpen(false), open);

  useEffect(() => {
    if (!globalShortcut) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [globalShortcut]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    const pages: Result[] = NAV_ITEMS.map((item) => ({
      id: item.href, label: item.label, hint: item.description, href: item.href, icon: item.icon, group: "Pages",
    }));
    if (!q) return pages;

    const customerName = (id: string) => customers.find((c) => c.id === id)?.name ?? "";
    const matchedPages = pages.filter((p) => p.label.toLowerCase().includes(q));
    const matchedInvoices: Result[] = invoices
      .filter((i) => i.number.toLowerCase().includes(q) || customerName(i.customerId).toLowerCase().includes(q))
      .slice(0, 4)
      .map((i) => ({ id: i.id, label: i.number, hint: customerName(i.customerId), href: `/invoices?q=${encodeURIComponent(i.number)}`, icon: FileText, group: "Invoices" }));
    const matchedCustomers: Result[] = customers
      .filter((c) => c.name.toLowerCase().includes(q) || c.contactPerson.toLowerCase().includes(q))
      .slice(0, 4)
      .map((c) => ({ id: c.id, label: c.name, hint: c.contactPerson, href: `/customers?q=${encodeURIComponent(c.name)}`, icon: Users, group: "Customers" }));
    return [...matchedPages, ...matchedInvoices, ...matchedCustomers];
  }, [query, invoices, customers]);

  const go = (result: Result | undefined) => {
    if (!result) return;
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
    router.push(result.href);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (event.key === "Enter") go(results[active]);
  };

  let lastGroup = "";

  return (
    <div ref={wrapperRef} className="relative w-full">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
      <input
        ref={inputRef}
        autoFocus={autoFocus}
        value={query}
        onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        type="search"
        placeholder="Search invoices, customers…"
        aria-label="Search"
        className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-14 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white"
      />
      {globalShortcut && (
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-white px-1.5 py-0.5 text-[11px] font-medium text-ink-400 lg:block">
          Ctrl K
        </kbd>
      )}

      {open && (
        <div className="absolute left-0 right-0 top-12 z-50 max-h-80 overflow-y-auto rounded-xl border border-line bg-white p-2 shadow-pop">
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-ink-500">No matches for “{query}”. Try an invoice number or customer name.</p>
          ) : (
            results.map((result, index) => {
              const showGroup = result.group !== lastGroup;
              lastGroup = result.group;
              const Icon = result.icon;
              return (
                <div key={`${result.group}-${result.id}`}>
                  {showGroup && <p className="px-3 pb-1 pt-2 text-xs font-semibold text-ink-400">{result.group}</p>}
                  <button
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(result)}
                    className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left", index === active ? "bg-brand-50" : "hover:bg-surface")}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-ink-400" aria-hidden />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink-900">{result.label}</span>
                      <span className="block truncate text-xs text-ink-500">{result.hint}</span>
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
