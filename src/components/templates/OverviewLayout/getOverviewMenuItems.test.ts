import { describe, test, expect } from "vitest";

import {
  getOverviewMenuItems,
  type OverviewMenuItemsInput,
} from "./getOverviewMenuItems";

import { OVERVIEW_SECTION_IDS } from "@/components/organisms/Overview/overviewSectionIds";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

function buildInput(
  overrides: Partial<OverviewMenuItemsInput> = {},
): OverviewMenuItemsInput {
  const slug = overrides.slug ?? "mathematics";
  const { strands = [], ...subSubjectOverrides } = overrides;
  return {
    ...fixtureSubSubject(
      {
        slug,
        rationale: "Test rationale",
        aims: ["Test aim"],
        tools_and_datasets: "Test tools and data sets",
        subject_practices: undefined,
        ...subSubjectOverrides,
      },
      { subjectSlug: slug },
    ),
    strands,
  };
}

describe("getOverviewMenuItems", () => {
  test("includes strands when content-bearing strands are present", () => {
    const menuItems = getOverviewMenuItems({
      ...buildInput(),
      strands: [
        fixtureStrand(
          { slug: "number", name: "Number" },
          { subSubjectSlug: "mathematics" },
        ),
      ],
    });

    expect(menuItems).toContainEqual({
      id: OVERVIEW_SECTION_IDS.STRANDS,
      text: "Strands",
      href: `#${OVERVIEW_SECTION_IDS.STRANDS}`,
    });
  });

  test("excludes strands when no content-bearing strands are present", () => {
    const menuItems = getOverviewMenuItems(buildInput({ strands: [] }));

    expect(
      menuItems.some((item) => item.id === OVERVIEW_SECTION_IDS.STRANDS),
    ).toBe(false);
  });

  test("includes rationale when present", () => {
    const menuItems = getOverviewMenuItems(buildInput());
    expect(menuItems).toContainEqual({
      id: OVERVIEW_SECTION_IDS.RATIONALE,
      text: "Rationale",
      href: `#${OVERVIEW_SECTION_IDS.RATIONALE}`,
    });
  });

  test("excludes rationale when empty", () => {
    const menuItems = getOverviewMenuItems(buildInput({ rationale: "" }));
    expect(
      menuItems.some((item) => item.id === OVERVIEW_SECTION_IDS.RATIONALE),
    ).toBe(false);
  });

  test("excludes aims when empty", () => {
    const menuItems = getOverviewMenuItems(buildInput({ aims: [] }));
    expect(
      menuItems.some((item) => item.id === OVERVIEW_SECTION_IDS.AIMS),
    ).toBe(false);
  });

  test("includes aims when non-empty", () => {
    const menuItems = getOverviewMenuItems(buildInput({ aims: ["Aim 1"] }));
    expect(menuItems).toContainEqual({
      id: OVERVIEW_SECTION_IDS.AIMS,
      text: "Aims",
      href: `#${OVERVIEW_SECTION_IDS.AIMS}`,
    });
  });

  test("includes tools and datasets only for maths subjects", () => {
    const mathsMenuItems = getOverviewMenuItems(
      buildInput({ slug: "mathematics" }),
    );
    expect(mathsMenuItems).toContainEqual({
      id: OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS,
      text: "Technological tools and data sets",
      href: `#${OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS}`,
    });

    const englishMenuItems = getOverviewMenuItems(
      buildInput({ slug: "english" }),
    );
    expect(
      englishMenuItems.some(
        (item) => item.id === OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS,
      ),
    ).toBe(false);
  });

  test("excludes tools and datasets when empty even for maths", () => {
    const menuItems = getOverviewMenuItems(
      buildInput({ slug: "maths", tools_and_datasets: "" }),
    );
    expect(
      menuItems.some(
        (item) => item.id === OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS,
      ),
    ).toBe(false);
  });

  test("uses the subject_practices title when present", () => {
    const menuItems = getOverviewMenuItems(
      buildInput({
        subject_practices: {
          title: "Custom practices title",
          practices: [{ name: "Practice", statements: ["Do a thing"] }],
        },
      }),
    );
    expect(menuItems).toContainEqual({
      id: OVERVIEW_SECTION_IDS.PRACTICES,
      text: "Custom practices title",
      href: `#${OVERVIEW_SECTION_IDS.PRACTICES}`,
    });
  });

  test.each(["mathematics", "physical-education", "languages"])(
    "falls back to 'Subject practices' for %s when subject_practices has no title",
    (slug) => {
      const menuItems = getOverviewMenuItems(
        buildInput({
          slug,
          subject_practices: {
            title: "",
            practices: [],
            intro: "Intro text",
          },
        }),
      );
      expect(menuItems).toContainEqual({
        id: OVERVIEW_SECTION_IDS.PRACTICES,
        text: "Subject practices",
        href: `#${OVERVIEW_SECTION_IDS.PRACTICES}`,
      });
    },
  );

  test("excludes practices when subject_practices has neither practices nor intro", () => {
    const menuItems = getOverviewMenuItems(
      buildInput({
        subject_practices: { title: "", practices: [] },
      }),
    );
    expect(
      menuItems.some((item) => item.id === OVERVIEW_SECTION_IDS.PRACTICES),
    ).toBe(false);
  });

  test("excludes practices when subject_practices is absent", () => {
    const menuItems = getOverviewMenuItems(
      buildInput({ subject_practices: undefined }),
    );
    expect(
      menuItems.some((item) => item.id === OVERVIEW_SECTION_IDS.PRACTICES),
    ).toBe(false);
  });

  test("returns menu items in a fixed order", () => {
    const menuItems = getOverviewMenuItems(
      buildInput({
        slug: "mathematics",
        strands: [
          fixtureStrand(
            { slug: "number", name: "Number" },
            { subSubjectSlug: "mathematics" },
          ),
        ],
        subject_practices: {
          title: "Practices",
          practices: [{ name: "Practice", statements: [] }],
        },
      }),
    );
    expect(menuItems.map((item) => item.id)).toEqual([
      OVERVIEW_SECTION_IDS.RATIONALE,
      OVERVIEW_SECTION_IDS.AIMS,
      OVERVIEW_SECTION_IDS.TOOLS_AND_DATASETS,
      OVERVIEW_SECTION_IDS.PRACTICES,
      OVERVIEW_SECTION_IDS.STRANDS,
    ]);
  });

  test("ends with the glossary for sub-subjects with a glossary page", () => {
    const menuItems = getOverviewMenuItems({
      ...buildInput(),
      glossaryHref: "/subjects/english/glossary",
    });

    expect(menuItems.at(-1)).toEqual({
      id: OVERVIEW_SECTION_IDS.GLOSSARY,
      text: "Glossary",
      href: `#${OVERVIEW_SECTION_IDS.GLOSSARY}`,
    });
  });

  test("excludes the glossary without a glossary page", () => {
    const menuItems = getOverviewMenuItems(buildInput());
    expect(
      menuItems.some((item) => item.id === OVERVIEW_SECTION_IDS.GLOSSARY),
    ).toBe(false);
  });
});
