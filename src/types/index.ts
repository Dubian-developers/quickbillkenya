export type InvoiceStatus = "draft" | "pending" | "paid" | "overdue";

export interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  number: string;
  customerId: string;
  issueDate: string; // ISO yyyy-mm-dd
  dueDate: string;
  paidDate?: string;
  status: InvoiceStatus;
  vatRate: number; // e.g. 0.16
  items: LineItem[];
}

export interface Customer {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  kraPin: string;
  location: string;
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  href: string;
}
