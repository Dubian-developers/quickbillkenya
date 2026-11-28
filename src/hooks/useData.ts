"use client";

import { SAMPLE_CUSTOMERS } from "@/data/customers";
import { SAMPLE_INVOICES } from "@/data/invoices";
import type { Customer, Invoice } from "@/types";
import { useLocalStorage } from "./useLocalStorage";

export const STORAGE_PREFIX = "quickbill:";

/** Invoices persisted in localStorage, seeded with realistic sample data. */
export function useInvoices() {
  return useLocalStorage<Invoice[]>(`${STORAGE_PREFIX}invoices`, SAMPLE_INVOICES);
}

/** Customers persisted in localStorage, seeded with realistic sample data. */
export function useCustomers() {
  return useLocalStorage<Customer[]>(`${STORAGE_PREFIX}customers`, SAMPLE_CUSTOMERS);
}
