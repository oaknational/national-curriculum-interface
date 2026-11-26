export const OVERVIEW_SECTION_IDS = {
  RATIONALE: "rationale",
  AIMS: "aims",
  TOOLS_AND_DATASETS: "tools-and-datasets",
  PRACTICES: "practices",
  STRANDS: "strands",
  GLOSSARY: "glossary",
} as const;

export type OverviewSectionId =
  (typeof OVERVIEW_SECTION_IDS)[keyof typeof OVERVIEW_SECTION_IDS];
