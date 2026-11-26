"use client";
import { ReactNode, Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";

import SideNavLayout from "@/components/templates/SideNavLayout";
import { ContentDescriptor, SubStrand } from "@/schemas";
import {
  filterContentDescriptorsBySubStrandSlug,
  keyStagesFromContentDescriptors,
  yearsFromContentDescriptors,
} from "@/utils/data";
import { phaseSlugToText, yearOrKeyStageSlugToText } from "@/utils/format";
import { phasesFromContentDescriptors } from "@/utils/phase";
import { sortMixed, splitByPhase } from "@/utils/sorting";

export type ByStrandSideNavLayoutProps = {
  title: string;
  description?: string;
  subStrands: SubStrand[];
  contentDescriptors: ContentDescriptor[];
  filterSlot?: ReactNode;
  bannerSlot?: ReactNode;
  belowDescriptionSlot?: ReactNode;
  viewBySwitcher: ReactNode;
  groupByPhase?: boolean;
  children: ReactNode;
};

// Unfiltered fallback so the static HTML is complete — see `ByStrand`.
export function ByStrandSideNavLayout(props: ByStrandSideNavLayoutProps) {
  return (
    <Suspense fallback={<SideNavForSubStrand {...props} />}>
      <FilteredByStrandSideNavLayout {...props} />
    </Suspense>
  );
}

function FilteredByStrandSideNavLayout(props: ByStrandSideNavLayoutProps) {
  const searchParams = useSearchParams();
  return (
    <SideNavForSubStrand
      {...props}
      selectedSubStrandSlug={searchParams?.get("subStrand")}
    />
  );
}

// A cross-phase key stage (KS2-3) belongs to neither phase, so its group gets
// the generic heading the design uses.
function phaseMenuTitle(phaseSlug: string) {
  return phaseSlug === "crossPhase" ? "Contents" : phaseSlugToText(phaseSlug);
}

function SideNavForSubStrand({
  title,
  description,
  subStrands,
  contentDescriptors,
  filterSlot,
  bannerSlot,
  belowDescriptionSlot,
  viewBySwitcher,
  groupByPhase = false,
  children,
  selectedSubStrandSlug,
}: ByStrandSideNavLayoutProps & { selectedSubStrandSlug?: string | null }) {
  const menus = useMemo(() => {
    const filteredContentDescriptors = filterContentDescriptorsBySubStrandSlug(
      contentDescriptors,
      subStrands,
      selectedSubStrandSlug,
    );

    if (groupByPhase) {
      const menuItems = phasesFromContentDescriptors(
        filteredContentDescriptors,
      ).map((phase) => ({
        id: phase.slug,
        text: phase.label,
        href: `#${phase.slug}`,
      }));
      return menuItems.length > 0 ? [{ title: "Phase", menuItems }] : [];
    }

    const phases = splitByPhase(
      sortMixed([
        ...yearsFromContentDescriptors(filteredContentDescriptors),
        ...keyStagesFromContentDescriptors(filteredContentDescriptors),
      ]),
    );

    return Object.entries(phases)
      .filter(([, slugs]) => slugs.length > 0)
      .map(([phaseSlug, slugs]) => ({
        title: phaseMenuTitle(phaseSlug),
        menuItems: slugs.map((slug) => ({
          id: slug,
          text: yearOrKeyStageSlugToText(slug),
          href: `#${slug}`,
        })),
      }));
  }, [contentDescriptors, selectedSubStrandSlug, subStrands, groupByPhase]);

  return (
    <SideNavLayout
      title={title}
      description={description}
      menus={menus}
      filterSlot={filterSlot}
      bannerSlot={bannerSlot}
      belowDescriptionSlot={belowDescriptionSlot}
      viewBySwitcher={viewBySwitcher}
    >
      {children}
    </SideNavLayout>
  );
}
