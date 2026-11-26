import { ReactNode } from "react";
import { notFound } from "next/navigation";

import { SubStrandFilter } from "@/components/organisms/SubStrandFilter";
import { ByStrandSideNavLayout } from "@/components/templates/ByStrandSideNavLayout";
import { ModalWrapper } from "@/components/molecules/Modal";
import RsheGuidanceBanner from "@/components/molecules/RsheGuidanceBanner";
import PhonicsGuidanceBanner from "@/components/atoms/PhonicsGuidanceBanner";
import { isRsheSubject } from "@/utils/data";
import { isChoiceSetDescriptor } from "@/utils/descriptor";
import { isGroupedByPhase } from "@/utils/phase";
import { isPhoneme } from "@/utils/phoneme";
import { allContentByStrand, getSubjectContent } from "@/utils/store-helpers";
import { decodeUrlComponents } from "@/utils/url";
import ViewBySwitcher from "@/components/molecules/ViewBySwitcher";
import { getViewBySwitcherProps } from "@/components/molecules/ViewBySwitcher/props";
import { Category } from "@/config/constants";

export type ByStrandSlugs =
  | [strandSlug: string]
  | [
      strandSlug: string,
      cdType: "content-descriptor" | "sub-content-descriptor",
      cdSlug: string,
    ];

export default async function ByStrandLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{
    subjectSlug: string;
    bySlugs: string[];
  }>;
}) {
  const { subjectSlug, bySlugs } = decodeUrlComponents(await params);
  const [strandSlug, cdType, cdSlug] = bySlugs as ByStrandSlugs;
  const initialDescriptor =
    cdType && cdSlug ? { slug: cdSlug, cdType, subjectSlug } : null;
  const [data, subjectContent] = await Promise.all([
    allContentByStrand(subjectSlug, strandSlug),
    getSubjectContent(subjectSlug),
  ]);
  if (!data || !subjectContent) {
    notFound();
  }

  const { strand, subStrands, contentdescriptors } = data;
  // Choice sets are read as a whole, so their strands are not filtered.
  const hasChoiceSets = contentdescriptors.some(isChoiceSetDescriptor);
  const filterSubStrands = subStrands.filter((s) => !s.duplicatesStrand);

  return (
    <ModalWrapper
      isOpen={!!cdSlug}
      modalKey={cdSlug}
      initialDescriptor={initialDescriptor}
    >
      <ByStrandSideNavLayout
        groupByPhase={isGroupedByPhase(subjectSlug)}
        title={strand.name}
        description={strand.description}
        subStrands={subStrands}
        contentDescriptors={contentdescriptors}
        filterSlot={
          !hasChoiceSets &&
          filterSubStrands.length > 0 && (
            <SubStrandFilter subStrands={filterSubStrands} />
          )
        }
        bannerSlot={isRsheSubject(subjectSlug) && <RsheGuidanceBanner />}
        belowDescriptionSlot={
          contentdescriptors.some(isPhoneme) && <PhonicsGuidanceBanner />
        }
        viewBySwitcher={
          <ViewBySwitcher
            {...getViewBySwitcherProps(
              subjectSlug,
              Category.BY_STRAND,
              subjectContent.contentdescriptors,
            )}
          />
        }
      >
        {children}
      </ByStrandSideNavLayout>
    </ModalWrapper>
  );
}
