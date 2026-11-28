import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
  tone?: "default" | "danger";
}

export function StatCard({ label, value, note, icon: Icon, tone = "default" }: StatCardProps) {
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink-500">{label}</p>
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", tone === "danger" ? "bg-red-50 text-red-600" : "bg-brand-50 text-brand-600")}>
          <Icon className="h-[18px] w-[18px]" aria-hidden />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight tabular-nums text-ink-900">{value}</p>
      <p className="mt-1 text-sm text-ink-500">{note}</p>
    </div>
  );
}
