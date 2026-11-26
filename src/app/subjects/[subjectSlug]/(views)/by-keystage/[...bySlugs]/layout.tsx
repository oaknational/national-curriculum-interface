import { ReactNode } from "react";
import { notFound } from "next/navigation";

import SideNavLayout from "@/components/templates/SideNavLayout";
import { ModalWrapper } from "@/components/molecules/Modal";
import RsheGuidanceBanner from "@/components/molecules/RsheGuidanceBanner";
import { decodeUrlComponents } from "@/utils/url";
import { getYearOrKeyStageNavigation } from "@/utils/store-helpers";
import {
  buildStrandMenus,
  getYearOrKeyStageDescription,
  getYearOrKeyStageDescriptionTitle,
  isRsheSubject,
} from "@/utils/data";
import { Category } from "@/config/constants";
import ViewBySwitcher from "@/components/molecules/ViewBySwitcher";
import { getViewBySwitcherProps } from "@/components/molecules/ViewBySwitcher/props";

export type ByKeyStageSlugs =
  | [keyStageOrYearSlug: string]
  | [
      keyStageOrYearSlug: string,
      cdType: "content-descriptor" | "sub-content-descriptor",
      cdSlug: string,
    ];

export default async function ByKeyStageLayout({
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
  const [keyStageOrYearSlug, cdType, cdSlug] = bySlugs as ByKeyStageSlugs;
  const initialDescriptor =
    cdType && cdSlug ? { slug: cdSlug, cdType, subjectSlug } : null;
  const navigation = await getYearOrKeyStageNavigation(
    subjectSlug,
    keyStageOrYearSlug,
  );

  if (!navigation) {
    notFound();
  }

  const { subsubject, strandsWithDescriptors, subStrands, contentdescriptors } =
    navigation;
  const menus = buildStrandMenus(
    strandsWithDescriptors,
    subStrands,
    contentdescriptors,
  );

  return (
    <ModalWrapper
      isOpen={!!cdSlug}
      modalKey={cdSlug}
      initialDescriptor={initialDescriptor}
      ksOrYearSlug={keyStageOrYearSlug}
    >
      <SideNavLayout
        category={Category.BY_KEY_STAGE}
        title={getYearOrKeyStageDescriptionTitle(
          subjectSlug,
          keyStageOrYearSlug,
        )}
        description={getYearOrKeyStageDescription(
          keyStageOrYearSlug,
          subsubject,
        )}
        menus={menus}
        bannerSlot={isRsheSubject(subjectSlug) && <RsheGuidanceBanner />}
        viewBySwitcher={
          <ViewBySwitcher
            {...getViewBySwitcherProps(subjectSlug, Category.BY_KEY_STAGE, [])}
          />
        }
      >
        {children}
      </SideNavLayout>
    </ModalWrapper>
  );
}
