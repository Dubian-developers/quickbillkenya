import type { Invoice } from "@/types";

export const SAMPLE_INVOICES: Invoice[] = [
  { id: "i49", number: "QB-2026-0049", customerId: "c4", issueDate: "2026-11-27", dueDate: "2026-12-11", status: "draft", vatRate: 0.16,
    items: [{ description: "Mobile app consulting (hours)", quantity: 20, unitPrice: 7500 }] },
  { id: "i48", number: "QB-2026-0048", customerId: "c1", issueDate: "2026-11-24", dueDate: "2026-12-08", status: "pending", vatRate: 0.16,
    items: [{ description: "Booking system setup", quantity: 1, unitPrice: 85000 }, { description: "Monthly maintenance", quantity: 1, unitPrice: 15000 }] },
  { id: "i47", number: "QB-2026-0047", customerId: "c4", issueDate: "2026-11-20", dueDate: "2026-12-04", status: "pending", vatRate: 0.16,
    items: [{ description: "Website redesign", quantity: 1, unitPrice: 180000 }, { description: "Hosting (12 months)", quantity: 1, unitPrice: 24000 }] },
  { id: "i46", number: "QB-2026-0046", customerId: "c2", issueDate: "2026-11-12", dueDate: "2026-11-26", status: "overdue", vatRate: 0.16,
    items: [{ description: "Packaging crates", quantity: 400, unitPrice: 85 }, { description: "Delivery to Industrial Area", quantity: 1, unitPrice: 6500 }] },
  { id: "i45", number: "QB-2026-0045", customerId: "c6", issueDate: "2026-11-05", dueDate: "2026-11-19", paidDate: "2026-11-17", status: "paid", vatRate: 0.16,
    items: [{ description: "Cooling tank servicing", quantity: 3, unitPrice: 12500 }, { description: "Replacement parts", quantity: 1, unitPrice: 18400 }] },
  { id: "i44", number: "QB-2026-0044", customerId: "c7", issueDate: "2026-10-28", dueDate: "2026-11-11", status: "overdue", vatRate: 0.16,
    items: [{ description: "Site consultancy (days)", quantity: 5, unitPrice: 20000 }] },
  { id: "i43", number: "QB-2026-0043", customerId: "c5", issueDate: "2026-10-22", dueDate: "2026-11-05", paidDate: "2026-11-03", status: "paid", vatRate: 0.16,
    items: [{ description: "Staff uniforms", quantity: 40, unitPrice: 2200 }] },
  { id: "i42", number: "QB-2026-0042", customerId: "c3", issueDate: "2026-10-15", dueDate: "2026-10-29", status: "overdue", vatRate: 0.16,
    items: [{ description: "Fleet tracker installation", quantity: 6, unitPrice: 9500 }] },
  { id: "i41", number: "QB-2026-0041", customerId: "c8", issueDate: "2026-10-08", dueDate: "2026-10-22", paidDate: "2026-10-20", status: "paid", vatRate: 0.16,
    items: [{ description: "Fabric printing (metres)", quantity: 250, unitPrice: 640 }] },
  { id: "i40", number: "QB-2026-0040", customerId: "c1", issueDate: "2026-10-01", dueDate: "2026-10-15", paidDate: "2026-10-12", status: "paid", vatRate: 0.16,
    items: [{ description: "Brochure design", quantity: 1, unitPrice: 45000 }] },
];

export const MONTHLY_REVENUE = [
  { month: "Jun", amount: 312000 },
  { month: "Jul", amount: 428500 },
  { month: "Aug", amount: 391200 },
  { month: "Sep", amount: 465800 },
  { month: "Oct", amount: 540300 },
  { month: "Nov", amount: 276900 },
];
