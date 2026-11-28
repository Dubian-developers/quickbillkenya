import type { AppNotification } from "@/types";

export const SAMPLE_NOTIFICATIONS: AppNotification[] = [
  { id: "n1", title: "Invoice QB-2026-0046 is overdue", detail: "Nairobi Fresh Produce was due on 26 Nov.", time: "2 days ago", href: "/invoices" },
  { id: "n2", title: "Payment received", detail: "Rift Valley Dairies paid QB-2026-0045.", time: "11 days ago", href: "/invoices" },
  { id: "n3", title: "VAT return due 20 Dec", detail: "Review your tax settings before you file.", time: "This week", href: "/settings" },
];
