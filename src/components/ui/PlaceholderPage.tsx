import { ArrowLeft, type LucideIcon } from "lucide-react";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";
import { PageHeader } from "./PageHeader";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

/** Temporary page body used until each screen is built. */
export function PlaceholderPage({ title, description, icon }: PlaceholderPageProps) {
  return (
    <div className="space-y-8">
      <PageHeader title={title} description={description} />
      <EmptyState
        icon={icon}
        title={`${title} is coming next`}
        description="The layout, navigation and sample data are ready. This screen is the next one on the build list."
        action={
          <Button href="/dashboard" variant="secondary" icon={<ArrowLeft className="h-4 w-4" aria-hidden />}>
            Back to dashboard
          </Button>
        }
      />
    </div>
  );
}
