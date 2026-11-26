import { describe, test, expect, Mock } from "vitest";
import { useSearchParams } from "next/navigation";

import { basic, phaseGrouped } from "./ByStrand.fixtures";

import { ByStrand, ByStrandPageProps } from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { SCIENCE_DISCIPLINE_SLUGS } from "@/utils/data";
import { buildByStrandUrl } from "@/utils/url";

describe("ByStrand", () => {
  test("defaults to all when no ?subStrand provided", () => {
    const { baseElement } = renderWithTheme(<ByStrand {...basic} />);
    const headingElsTextContent = [...baseElement.querySelectorAll("h4")].map(
      (headingEl) => {
        return headingEl.textContent;
      },
    );
    expect(headingElsTextContent).toEqual([
      "Substrand 1",
      "Substrand 1",
      "Substrand 2",
    ]);
    expect(baseElement).toMatchSnapshot();
  });

  test("filter by subStrand when ?subStrand is provided", () => {
    (useSearchParams as Mock).mockReturnValue(
      new URLSearchParams({
        subStrand: "substrand-2",
      }),
    );
    const { baseElement } = renderWithTheme(<ByStrand {...basic} />);
    const headingElsTextContent = [...baseElement.querySelectorAll("h4")].map(
      (headingEl) => {
        return headingEl.textContent;
      },
    );
    expect(headingElsTextContent).toEqual(["Substrand 2"]);
    expect(baseElement).toMatchSnapshot();
  });

  test("shows sub-content descriptors when filtering by sub-strand", () => {
    (useSearchParams as Mock).mockReturnValue(
      new URLSearchParams({
        subStrand: "substrand-2",
      }),
    );
    const { baseElement } = renderWithTheme(<ByStrand {...basic} />);
    expect(baseElement.textContent).toContain("Sub cd 3");
  });

  test("renders Primary and Secondary section headings when grouped by phase", () => {
    (useSearchParams as Mock).mockReturnValue(new URLSearchParams());
    const { baseElement } = renderWithTheme(<ByStrand {...phaseGrouped} />);

    expect(baseElement.textContent).toContain("Primary");
    expect(baseElement.textContent).toContain("Secondary");
    expect(baseElement.textContent).not.toContain("Key stage 1 & 2");
    expect(baseElement.textContent).not.toContain("Key stage 3 & 4");
    expect(baseElement.querySelector("#primary")).toBeTruthy();
    expect(baseElement.querySelector("#secondary")).toBeTruthy();
  });

  test("banners sub-strands delivered across all three sciences", () => {
    (useSearchParams as Mock).mockReturnValue(new URLSearchParams());
    const data: ByStrandPageProps = {
      ...basic,
      baseUrl: buildByStrandUrl(
        "biology",
        "thinking-and-working-scientifically",
      ),
      subjectSlug: "biology",
      subStrands: basic.subStrands.map((subStrand) => ({
        ...subStrand,
        deliverySubjectSlugs: SCIENCE_DISCIPLINE_SLUGS,
        strandDeliverySubjectSlugs: SCIENCE_DISCIPLINE_SLUGS,
      })),
    };

    const { baseElement } = renderWithTheme(<ByStrand {...data} />);

    expect(baseElement.textContent).toContain(
      "This content can be taught through any of the sciences (biology, chemistry or physics) in any year group within this key stage.",
    );
  });

  test("gives each year/key-stage section its own statement rather than blending across them", () => {
    (useSearchParams as Mock).mockReturnValue(new URLSearchParams());
    const mixed = fixtureSubStrand(
      { slug: "mixed", name: "Mixed" },
      { strandSlug: "history" },
    );
    const { baseElement } = renderWithTheme(
      <ByStrand
        baseUrl={buildByStrandUrl("history", "history")}
        subjectSlug="history"
        strand={fixtureStrand(
          { slug: "history" },
          { subSubjectSlug: "history" },
        )}
        subStrands={[mixed]}
        contentDescriptors={[
          fixtureContentDescriptor(
            { slug: "cd-ks3", keystage: "ks3", connector: "to" },
            { subStrandSlug: "mixed" },
          ),
          fixtureContentDescriptor(
            { slug: "cd-ks4", keystage: "ks4", connector: "about" },
            { subStrandSlug: "mixed" },
          ),
        ]}
        subContentDescriptors={[]}
      />,
    );

    const statements = [
      ...baseElement.querySelectorAll("[data-testid='sub-strand-statement']"),
    ].map((el) => el.textContent);
    expect(statements).toEqual([
      "Pupils should be taught to...",
      "Pupils should be taught about...",
    ]);
  });

  test("renders cross-phase content once, under a Key stages 2-3 section", () => {
    (useSearchParams as Mock).mockReturnValue(new URLSearchParams());
    const vowels = fixtureSubStrand(
      { slug: "vowels", name: "Vowels" },
      { strandSlug: "phonics" },
    );
    const { baseElement } = renderWithTheme(
      <ByStrand
        baseUrl={buildByStrandUrl("languages", "phonics")}
        subjectSlug="languages"
        strand={fixtureStrand(
          { slug: "phonics" },
          { subSubjectSlug: "languages" },
        )}
        subStrands={[vowels]}
        contentDescriptors={[
          fixtureContentDescriptor(
            {
              slug: "phoneme-i",
              name: "/i/\nSynthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
              type: "phoneme",
              keystage: "ks2&ks3",
              languageVariants: [{ language: "french", graphemes: "i, î, y" }],
            },
            { subStrandSlug: "vowels" },
          ),
        ]}
        subContentDescriptors={[]}
      />,
    );

    expect(
      [...baseElement.querySelectorAll("h3")].map((h) => h.textContent),
    ).toEqual(["Key stages 2-3"]);
    expect(baseElement.querySelectorAll("h4")).toHaveLength(1);
  });
});
