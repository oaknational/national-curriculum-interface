import { ReactNode } from "react";
import { notFound } from "next/navigation";

import { getOverviewMenuItems } from "./getOverviewMenuItems";

import RsheGuidanceBanner from "@/components/molecules/RsheGuidanceBanner";
import ViewBySwitcher from "@/components/molecules/ViewBySwitcher";
import { getViewBySwitcherProps } from "@/components/molecules/ViewBySwitcher/props";
import SideNavLayout from "@/components/templates/SideNavLayout";
import { Category } from "@/config/constants";
import { isRsheSubject } from "@/utils/data";
import { getGlossaryPageUrl } from "@/utils/glossary";
import {
  getStrandsWithDescriptors,
  getSubjectContent,
} from "@/utils/store-helpers";
import { decodeUrlComponents } from "@/utils/url";

export default async function OverviewLayout({
  params,
  children,
  category,
}: {
  params: Promise<{ subjectSlug: string }>;
  children: ReactNode;
  category: Category;
}) {
  const { subjectSlug } = decodeUrlComponents(await params);
  const content = await getSubjectContent(subjectSlug);

  if (!content) {
    notFound();
  }

  const strands = getStrandsWithDescriptors(content);
  const menuItems = getOverviewMenuItems({
    ...content.subsubject,
    strands,
    glossaryHref: getGlossaryPageUrl(subjectSlug, content.glossary),
  });
  const { contentdescriptors } = content;

  return (
    <SideNavLayout
      title="Overview"
      menus={[
        {
          title: "Contents",
          menuItems,
        },
      ]}
      bannerSlot={isRsheSubject(subjectSlug) && <RsheGuidanceBanner />}
      viewBySwitcher={
        <ViewBySwitcher
          {...getViewBySwitcherProps(subjectSlug, category, contentdescriptors)}
        />
      }
    >
      {children}
    </SideNavLayout>
  );
}
