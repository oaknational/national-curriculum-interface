import { yearOrKeyStageSlugToText } from "./format";
import { isGroupedByPhase, phasesFromContentDescriptors } from "./phase";
import { sortMixed } from "./sorting";
import {
  getStrandsWithDescriptors,
  getSubjectContent,
  selectKeystageAndYears,
} from "./store-helpers";
import { OVERVIEW_SLUG } from "./url";

import { Category } from "@/config/constants";
import type { TabType } from "@/analytics/events";

export type SubjectTabItem = {
  slug: string;
  label: string;
  href: string;
  type: TabType;
};

export { OVERVIEW_SLUG };

function tabHref(
  subjectSlug: string,
  category: Category,
  slug: string,
): string {
  return `/subjects/${subjectSlug}/${category}/${slug}`;
}

function overviewTab(subjectSlug: string, category: Category): SubjectTabItem {
  return {
    slug: OVERVIEW_SLUG,
    label: "Overview",
    href: tabHref(subjectSlug, category, OVERVIEW_SLUG),
    type: "overview",
  };
}

/**
 * Key stage / year group views in display order (phase views for RSHE). The
 * single source of truth for `by-keystage` pages: static params and the tab bar
 * both use it.
 */
export async function keyStageViewTabs(
  subjectSlug: string,
): Promise<SubjectTabItem[]> {
  const content = await getSubjectContent(subjectSlug);
  if (!content) return [];

  const { contentdescriptors } = content;
  const href = (slug: string) =>
    tabHref(subjectSlug, Category.BY_KEY_STAGE, slug);

  if (isGroupedByPhase(subjectSlug)) {
    return phasesFromContentDescriptors(contentdescriptors).map((phase) => ({
      slug: phase.slug,
      label: phase.label,
      href: href(phase.slug),
      type: "phase",
    }));
  }

  // Tag by source list rather than re-classifying the slug afterwards, so an
  // unrecognised slug can't be silently mislabelled.
  const yearsAndKeyStages = selectKeystageAndYears(content);
  const years = new Set(yearsAndKeyStages.years);
  const keyStages = yearsAndKeyStages.keyStages;

  return sortMixed([...years, ...keyStages]).map((slug) => ({
    slug,
    label: yearOrKeyStageSlugToText(slug),
    href: href(slug),
    type: years.has(slug) ? "year_group" : "key_stage",
  }));
}

/**
 * The strand views for a subject — only strands that actually have descriptors.
 * The same source-of-truth contract as {@link keyStageViewTabs}, for
 * `by-strand/[...bySlugs]`.
 */
export async function strandViewTabs(
  subjectSlug: string,
): Promise<SubjectTabItem[]> {
  const content = await getSubjectContent(subjectSlug);
  if (!content) return [];

  return getStrandsWithDescriptors(content).map((strand) => ({
    slug: strand.slug,
    label: strand.name,
    href: tabHref(subjectSlug, Category.BY_STRAND, strand.slug),
    type: "strand",
  }));
}

/**
 * Every tab shown in the bar: the overview, then the category's views.
 *
 * The overview is deliberately not part of the `*ViewTabs` helpers — it is a
 * separate route prerendered by `subjectStaticParams`, so keeping it out means
 * `static-params.ts` can map over the view helpers without filtering.
 */
export async function subjectTabs(
  subjectSlug: string,
  category: Category,
): Promise<SubjectTabItem[]> {
  const views =
    category === Category.BY_KEY_STAGE
      ? await keyStageViewTabs(subjectSlug)
      : await strandViewTabs(subjectSlug);

  if (views.length === 0) return [];

  return [overviewTab(subjectSlug, category), ...views];
}

/**
 * The `aria-label` for the tab bar's `nav`, describing what the tabs navigate
 * between.
 */
export function subjectTabsLabel(
  subjectSlug: string,
  category: Category,
): string {
  if (category === Category.BY_STRAND) return "Strands";

  return isGroupedByPhase(subjectSlug)
    ? "Phases"
    : "Key stages and year groups";
}

export type SubjectTabGroup = {
  tabs: SubjectTabItem[];
  label: string;
};

export type SubjectTabsByCategory = Record<Category, SubjectTabGroup>;

/**
 * Both categories' tab bars. The header's layout sits above the segment that
 * knows the category, so build both and let it pick by path.
 */
export async function subjectTabsByCategory(
  subjectSlug: string,
): Promise<SubjectTabsByCategory> {
  const [byKeyStage, byStrand] = await Promise.all([
    subjectTabs(subjectSlug, Category.BY_KEY_STAGE),
    subjectTabs(subjectSlug, Category.BY_STRAND),
  ]);

  return {
    [Category.BY_KEY_STAGE]: {
      tabs: byKeyStage,
      label: subjectTabsLabel(subjectSlug, Category.BY_KEY_STAGE),
    },
    [Category.BY_STRAND]: {
      tabs: byStrand,
      label: subjectTabsLabel(subjectSlug, Category.BY_STRAND),
    },
  };
}
