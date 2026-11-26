import type { ReactNode } from "react";

import OverviewLayout from "@/components/templates/OverviewLayout";
import { Category } from "@/config/constants";

export default function ByKeyStageOverviewLayout({
  params,
  children,
}: {
  params: Promise<{ subjectSlug: string }>;
  children: ReactNode;
}) {
  return (
    <OverviewLayout params={params} category={Category.BY_KEY_STAGE}>
      {children}
    </OverviewLayout>
  );
}
