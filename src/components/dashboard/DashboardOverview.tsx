"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Banknote, Clock, FilePlus2, Plus, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { MONTHLY_REVENUE } from "@/data/invoices";
import { useCustomers, useInvoices } from "@/hooks/useData";
import { formatKES } from "@/lib/format";
import { invoiceTotal } from "@/lib/invoice";
import { RecentInvoices } from "./RecentInvoices";
import { RevenueChart } from "./RevenueChart";
import { StatCard } from "./StatCard";

const QUICK_ACTIONS = [
  { label: "Create an invoice", href: "/create-invoice", icon: FilePlus2 },
  { label: "Add a customer", href: "/customers", icon: UserPlus },
  { label: "Review overdue invoices", href: "/invoices", icon: AlertTriangle },
];

export function DashboardOverview() {
  const [invoices] = useInvoices();
  const [customers] = useCustomers();

  const sum = (list: typeof invoices) => list.reduce((total, inv) => total + invoiceTotal(inv), 0);
  const overdue = invoices.filter((i) => i.status === "overdue");
  const pending = invoices.filter((i) => i.status === "pending");
  const paidThisMonth = invoices.filter((i) => i.status === "paid" && i.paidDate?.startsWith("2026-11"));

  return (
    <div className="space-y-6 sm:space-y-8">
      <PageHeader
        title="Dashboard"
        description="Here is where your billing stands today."
        actions={
          <Button href="/create-invoice" icon={<Plus className="h-4 w-4" aria-hidden />} className="sm:hidden">
            New invoice
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Outstanding" value={formatKES(sum([...pending, ...overdue]))} note={`${pending.length + overdue.length} unpaid invoices`} icon={Clock} />
        <StatCard label="Overdue" value={formatKES(sum(overdue))} note={`${overdue.length} invoices need follow-up`} icon={AlertTriangle} tone="danger" />
        <StatCard label="Paid in November" value={formatKES(sum(paidThisMonth))} note={`${paidThisMonth.length} payments received`} icon={Banknote} />
        <StatCard label="Customers" value={String(customers.length)} note="Across Nairobi, Mombasa and beyond" icon={Users} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Revenue" description="Paid invoices, last 6 months" className="lg:col-span-2">
          <RevenueChart data={MONTHLY_REVENUE} />
        </Card>

        <Card title="Quick actions">
          <ul className="-my-1 divide-y divide-line">
            {QUICK_ACTIONS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link href={href} className="group flex items-center gap-3 py-3.5 text-sm font-semibold text-ink-800 hover:text-brand-700">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <span className="flex-1">{label}</span>
                  <ArrowRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-brand-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <RecentInvoices invoices={invoices} customers={customers} />
    </div>
  );
}
