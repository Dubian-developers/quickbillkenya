import type { InvoiceStatus } from "@/types";
import { cn } from "@/lib/utils";

const STYLES: Record<InvoiceStatus, { label: string; classes: string; dot: string }> = {
  paid: { label: "Paid", classes: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  pending: { label: "Pending", classes: "bg-brand-50 text-brand-700", dot: "bg-brand-500" },
  overdue: { label: "Overdue", classes: "bg-red-50 text-red-700", dot: "bg-red-500" },
  draft: { label: "Draft", classes: "bg-slate-100 text-slate-600", dot: "bg-slate-400" },
};

export function StatusBadge({ status }: { status: InvoiceStatus }) {
  const style = STYLES[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", style.classes)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} aria-hidden />
      {style.label}
    </span>
  );
}
