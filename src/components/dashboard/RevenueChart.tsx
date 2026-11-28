import { formatKES } from "@/lib/format";

interface RevenueChartProps {
  data: { month: string; amount: number }[];
}

/** Lightweight bar chart built from plain elements; swap for a chart library later if needed. */
export function RevenueChart({ data }: RevenueChartProps) {
  const max = Math.max(...data.map((d) => d.amount));
  return (
    <div role="img" aria-label="Revenue by month" className="flex h-56 items-end gap-3 sm:gap-5">
      {data.map((d, index) => {
        const isCurrent = index === data.length - 1;
        return (
          <div key={d.month} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
            <span className="text-xs font-semibold tabular-nums text-ink-700 opacity-0 transition-opacity group-hover:opacity-100">
              {formatKES(d.amount)}
            </span>
            <div
              className={isCurrent ? "w-full rounded-t-md bg-brand-600" : "w-full rounded-t-md bg-brand-100 transition-colors group-hover:bg-brand-200"}
              style={{ height: `${Math.max((d.amount / max) * 78, 4)}%` }}
            />
            <span className="text-xs font-medium text-ink-500">{d.month}</span>
          </div>
        );
      })}
    </div>
  );
}
