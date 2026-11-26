import { Category } from "@/config/constants";
import type { ViewMode } from "@/analytics/routeContext";
import type { ContentDescriptor } from "@/schemas";
import { yearsFromContentDescriptors } from "@/utils/data";
import { isGroupedByPhase } from "@/utils/phase";
import { buildSubjectOverviewUrl } from "@/utils/url";

export type ViewBySwitcherProps = {
  icon: "strand" | "class-grouping";
  href: string;
  linkText: string;
  description: string;
  toViewMode: ViewMode;
};

export function getViewBySwitcherProps(
  subjectSlug: string,
  category: Category,
  contentDescriptors: ContentDescriptor[],
): ViewBySwitcherProps {
  if (category === Category.BY_KEY_STAGE) {
    return {
      icon: "strand",
      href: buildSubjectOverviewUrl(subjectSlug, Category.BY_STRAND),
      linkText: "View by strands",
      description: "Understand how learning progresses over time",
      toViewMode: "by_strand",
    };
  }

  const href = buildSubjectOverviewUrl(subjectSlug, Category.BY_KEY_STAGE);

  if (isGroupedByPhase(subjectSlug)) {
    return {
      icon: "class-grouping",
      href,
      linkText: "View by phase",
      description: "Find what to teach for a phase",
      toViewMode: "by_keystage",
    };
  }

  if (yearsFromContentDescriptors(contentDescriptors).length > 0) {
    return {
      icon: "class-grouping",
      href,
      linkText: "View by key stage & year group",
      description: "Find what to teach for a key stage & year group",
      toViewMode: "by_keystage",
    };
  }

  return {
    icon: "class-grouping",
    href,
    linkText: "View by key stage",
    description: "Find what to teach for a key stage",
    toViewMode: "by_keystage",
  };
}
