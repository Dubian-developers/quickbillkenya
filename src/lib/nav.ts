import {
  FilePlus2,
  FileText,
  LayoutDashboard,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, description: "Overview of your billing" },
  { label: "Create Invoice", href: "/create-invoice", icon: FilePlus2, description: "Bill a customer" },
  { label: "Invoices", href: "/invoices", icon: FileText, description: "Track and manage invoices" },
  { label: "Customers", href: "/customers", icon: Users, description: "Your customer directory" },
  { label: "Settings", href: "/settings", icon: Settings, description: "Business and tax details" },
];

export function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
