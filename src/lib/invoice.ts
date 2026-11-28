import type { Invoice } from "@/types";

export function invoiceSubtotal(invoice: Invoice): number {
  return invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

export function invoiceVat(invoice: Invoice): number {
  return invoiceSubtotal(invoice) * invoice.vatRate;
}

export function invoiceTotal(invoice: Invoice): number {
  return invoiceSubtotal(invoice) + invoiceVat(invoice);
}
