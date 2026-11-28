import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Invoices" };

export default function InvoicesPage() {
  return <PlaceholderPage title="Invoices" description="Search, filter and follow up on every invoice you have sent." icon={FileText} />;
}
