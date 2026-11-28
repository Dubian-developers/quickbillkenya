import Link from "next/link";
import { Receipt } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className="flex items-center gap-3" aria-label="QuickBill Kenya home">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white shadow-card">
        <Receipt className="h-5 w-5" aria-hidden />
      </span>
      <span className={cn("leading-none", compact && "sr-only")}>
        <span className="block text-[17px] font-extrabold tracking-tight text-ink-900">QuickBill</span>
        <span className="mt-1 block text-xs font-semibold text-brand-600">Kenya</span>
      </span>
    </Link>
  );
}
