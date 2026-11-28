"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate, formatKES } from "@/lib/format";
import { invoiceTotal } from "@/lib/invoice";
import type { Customer, Invoice } from "@/types";

export function RecentInvoices({ invoices, customers }: { invoices: Invoice[]; customers: Customer[] }) {
  const rows = [...invoices].sort((a, b) => b.issueDate.localeCompare(a.issueDate)).slice(0, 6);
  const customerName = (id: string) => customers.find((c) => c.id === id)?.name ?? "Unknown customer";

  return (
    <Card
      title="Recent invoices"
      description="Your latest billing activity"
      bodyClassName="p-0"
      action={
        <Link href="/invoices" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
          View all <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-ink-500">
              <th className="px-5 py-3 font-medium">Invoice</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="hidden px-5 py-3 font-medium md:table-cell">Due</th>
              <th className="px-5 py-3 text-right font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-surface">
                <td className="px-5 py-3.5 font-semibold text-ink-900">
                  <Link href={`/invoices?q=${encodeURIComponent(invoice.number)}`} className="hover:text-brand-600">{invoice.number}</Link>
                </td>
                <td className="px-5 py-3.5 text-ink-700">{customerName(invoice.customerId)}</td>
                <td className="hidden px-5 py-3.5 text-ink-500 md:table-cell">{formatDate(invoice.dueDate)}</td>
                <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-ink-900">{formatKES(invoiceTotal(invoice))}</td>
                <td className="px-5 py-3.5"><StatusBadge status={invoice.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
