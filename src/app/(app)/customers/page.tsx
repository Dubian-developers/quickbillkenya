import type { Metadata } from "next";
import { Users } from "lucide-react";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return <PlaceholderPage title="Customers" description="Keep contact details and KRA PINs for the people you bill." icon={Users} />;
}
