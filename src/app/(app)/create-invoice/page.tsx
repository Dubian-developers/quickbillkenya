import type { Metadata } from "next";
import { FilePlus2 } from "lucide-react";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Create Invoice" };

export default function CreateInvoicePage() {
  return <PlaceholderPage title="Create Invoice" description="Add line items, VAT and a due date, then send it to your customer." icon={FilePlus2} />;
}
