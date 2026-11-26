import { parentSubjectOf } from "./subjectMap";

import { Category } from "@/config/constants";
import { phaseFromSlug } from "@/utils/phase";
import { isValidKeyStage, isValidYear } from "@/utils/sorting";
import { GLOSSARY_SLUG, OVERVIEW_SLUG } from "@/utils/url";

/**
 * The two ways a subject can be browsed. The overview is the landing tab
 * within a view mode, not a mode of its own: `page_type: "subject"` marks it.
 */
export type ViewMode = "by_keystage" | "by_strand";

const viewModes: Record<Category, ViewMode> = {
  [Category.BY_KEY_STAGE]: "by_keystage",
  [Category.BY_STRAND]: "by_strand",
};

export type RouteContext = Partial<{
  page_type:
    | "home"
    | "subject"
    | "curriculum"
    | "glossary"
    | "policy"
    | "accessibility";
  /** The parent subject's slug, e.g. `english` for `reading`. */
  subject: string;
  sub_subject: string;
  view_mode: ViewMode;
  key_stage: string;
  year_group: string;
  phase: string;
  strand: string;
  sub_strand: string;
}>;

/**
 * Browsers percent-encode some slug characters in the pathname (RSHE's comma,
 * the `&` in `year3&4`), so decode before reading segments. Falls back to the
 * raw pathname on malformed input rather than throwing inside analytics.
 */
function decodePathname(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

function urlParts(value: string) {
  const url = new URL(value, "https://national-curriculum.example");
  return {
    pathname: decodePathname(url.pathname).replace(/\/$/, "") || "/",
    searchParams: url.searchParams,
  };
}

/** Returns the stable page identity, ignoring filters and descriptor modal routes. */
export function pageKey(value: string): string {
  const { pathname } = urlParts(value);
  return pathname.replace(
    /\/(?:content-descriptor|sub-content-descriptor)\/[^/]+$/,
    "",
  );
}

/**
 * Maps public URLs to the small, controlled set of page properties we analyse.
 */
export function routeContext(value: string): RouteContext {
  const { pathname, searchParams } = urlParts(value);
  if (pathname === "/") return { page_type: "home" };
  if (
    pathname === "/cookie-policy" ||
    pathname === "/privacy-policy" ||
    pathname === "/terms-and-conditions"
  ) {
    return { page_type: "policy" };
  }
  if (pathname === "/accessibility") return { page_type: "accessibility" };
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] !== "subjects" || !segments[1]) return {};

  const sub_subject = segments[1];
  const subject = parentSubjectOf(sub_subject);
  const subjectContext: RouteContext = {
    ...(subject && { subject }),
    sub_subject,
  };
  const category = segments[2];
  const selection = segments[3];
  if (category === GLOSSARY_SLUG) {
    return { page_type: "glossary", ...subjectContext };
  }
  if (category !== Category.BY_KEY_STAGE && category !== Category.BY_STRAND) {
    return { page_type: "subject", ...subjectContext };
  }

  const view_mode = viewModes[category];
  if (!selection || selection === OVERVIEW_SLUG) {
    return { page_type: "subject", ...subjectContext, view_mode };
  }

  const context: RouteContext = {
    page_type: "curriculum",
    ...subjectContext,
    view_mode,
  };

  if (category === Category.BY_KEY_STAGE) {
    // Only the production slug shapes are reported; anything else is omitted.
    if (isValidKeyStage(selection)) context.key_stage = selection;
    else if (isValidYear(selection)) context.year_group = selection;
    else if (phaseFromSlug(selection)) context.phase = selection;
  } else if (category === Category.BY_STRAND) {
    context.strand = selection;
    const subStrand = searchParams.get("subStrand");
    if (subStrand) context.sub_strand = subStrand;
  }

  return context;
}
