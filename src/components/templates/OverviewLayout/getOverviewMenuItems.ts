import type { SideMenuItem } from "@/components/templates/SideNavLayout";
import {
  OVERVIEW_SECTION_IDS,
  type OverviewSectionId,
} from "@/components/organisms/Overview/overviewSectionIds";
import {
  getPracticesTitle,
  isAimsVisible,
  isGlossaryVisible,
  isRationaleVisible,
  isStrandsVisible,
  isSubjectPracticesVisible,
  isToolsAndDatasetsVisible,
} from "@/components/organisms/Overview/overviewSectionPresence";
import { OVERVIEW_SECTION_TITLES } from "@/components/organisms/Overview/overviewSectionTitles";
import type { SubSubject } from "@/schemas/SubSubject";
import type { Strand } from "@/schemas/Strand";

export type OverviewMenuItemsInput = Pick<
  SubSubject,
  | "name"
  | "slug"
  | "rationale"
  | "aims"
  | "tools_and_datasets"
  | "subject_practices"
> & {
  strands: Pick<Strand, "_id">[];
  glossaryHref?: string;
};

function menuItem(id: OverviewSectionId, text: string): SideMenuItem {
  return { id, text, href: `#${id}` };
}

export function getOverviewMenuItems(
  input: OverviewMenuItemsInput,
): SideMenuItem[] {
  return [
    isRationaleVisible(input) &&
      menuItem(
        OVERVIEW_SECTION_IDS.RATIONALE,
        OVERVIEW_SECTION_TITLES.RATIONALE,
      ),
    isAimsVisible(input) &&
      menuItem(OVERVIEW_SECTION_IDS.AIMS, OVERVIEW_SECTION_TITLES.AIMS),
    isToolsAndDatasetsVisible(input) &&
      menuItem(
        OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS,
        OVERVIEW_SECTION_TITLES.TOOLS_AND_DATASETS,
      ),
    isSubjectPracticesVisible(input) &&
      menuItem(OVERVIEW_SECTION_IDS.PRACTICES, getPracticesTitle(input)),
    isGlossaryVisible(input.glossaryHref) &&
      menuItem(OVERVIEW_SECTION_IDS.GLOSSARY, OVERVIEW_SECTION_TITLES.GLOSSARY),
    isStrandsVisible(input.strands) &&
      menuItem(OVERVIEW_SECTION_IDS.STRANDS, OVERVIEW_SECTION_TITLES.STRANDS),
  ].filter((item): item is SideMenuItem => Boolean(item));
}
