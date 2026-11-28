# QuickBill Kenya

Frontend-only invoicing app for Kenyan businesses. Next.js App Router, TypeScript, Tailwind CSS, Lucide React.
No backend, API, database or authentication. State persists in `localStorage` under the `quickbill:` prefix.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run typecheck
```

## Structure

```
src/
  app/
    layout.tsx            Root layout, font, metadata
    page.tsx              Redirects to /dashboard
    (app)/                Route group wrapped by the dashboard layout
      layout.tsx          <DashboardShell>
      dashboard/ create-invoice/ invoices/ customers/ settings/
  components/
    layout/               DashboardShell, Sidebar, Topbar, SearchBox, NotificationsMenu, UserMenu, Logo
    dashboard/            DashboardOverview, StatCard, RevenueChart, RecentInvoices
    ui/                   Button, Card, StatusBadge, PageHeader, EmptyState, PlaceholderPage
  hooks/                  useLocalStorage, useOutsideClick, useData (invoices, customers)
  lib/                    nav config, formatting, invoice maths, utils
  data/                   Realistic sample invoices, customers, notifications
  types/                  Shared TypeScript types
```

Reset demo data from the account menu in the top bar.
