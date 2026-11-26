import { fireEvent, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import {
  contentDescriptors,
  duplicateSubStrand,
  duplicateSubStrandContentDescriptors,
  subContentDescriptors,
  subStrandDeliveredAcrossTheSciences,
  subStrandDeliveredWithinBiology,
  subStrandOfBiologyOnlyStrand,
  subStrandWithDescrption,
  subStrandWithoutDescrption,
  subStrandWithoutStatement,
  subStrandWithPhonicsStatement,
  phonemeContentDescriptors,
  wordListContentDescriptors,
  wordListSubContentDescriptors,
} from "./fixtures";

import { SubStrandCard } from ".";

import { ModalContext } from "@/components/molecules/Modal";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { renderWithTheme } from "@/utils/test";

describe("SubStrandCard", () => {
  test("has id including section and substrand slug for scroll navigation", () => {
    const { container } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="computing"
        subStrand={subStrandWithDescrption}
        contentDescriptors={contentDescriptors}
        subContentDescriptors={subContentDescriptors}
      />,
    );
    expect((container.firstChild as HTMLElement).id).toBe("ks1-test");
  });

  test("with description", () => {
    const { baseElement, getAllByRole, getByTestId } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="computing"
        subStrand={subStrandWithDescrption}
        contentDescriptors={contentDescriptors}
        subContentDescriptors={subContentDescriptors}
      />,
    );
    const headingEls = getAllByRole("heading");
    expect(headingEls).toHaveLength(1);
    expect(headingEls[0]?.tagName).toEqual("H4");
    expect(headingEls[0]?.textContent).toEqual("Test");
    const statementEl = getByTestId("sub-strand-statement");
    expect(statementEl.tagName).toEqual("P");
    expect(statementEl.textContent).toEqual(
      "Pupils should be taught how to/about...",
    );

    const listEls = getAllByRole("list");
    expect(listEls).toHaveLength(4);

    expect(baseElement).toMatchSnapshot();
  });

  test("without description", () => {
    const { baseElement, getAllByRole, getByTestId } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="computing"
        subStrand={subStrandWithoutDescrption}
        contentDescriptors={contentDescriptors}
        subContentDescriptors={subContentDescriptors}
      />,
    );
    const headingEls = getAllByRole("heading");
    expect(headingEls).toHaveLength(1);
    expect(headingEls[0]?.tagName).toEqual("H4");
    expect(headingEls[0]?.textContent).toEqual("Test");
    const statementEl = getByTestId("sub-strand-statement");
    expect(statementEl.tagName).toEqual("P");
    expect(statementEl.textContent).toEqual("Pupils should be taught about...");

    const listEls = getAllByRole("list");
    expect(listEls).toHaveLength(4);

    expect(baseElement).toMatchSnapshot();
  });

  test("renders each line of a multi-line description as its own paragraph", () => {
    const { baseElement } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="computing"
        subStrand={{
          ...subStrandWithDescrption,
          description: "First line\nSecond line",
        }}
        contentDescriptors={contentDescriptors}
        subContentDescriptors={subContentDescriptors}
      />,
    );

    const paragraphs = Array.from(baseElement.querySelectorAll("p")).map(
      (p) => p.textContent,
    );
    expect(paragraphs).toContain("First line");
    expect(paragraphs).toContain("Second line");
  });

  test("renders no statement when subStrand.statement is not set", () => {
    const { getAllByRole, queryByTestId } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="computing"
        subStrand={subStrandWithoutStatement}
        contentDescriptors={contentDescriptors}
        subContentDescriptors={subContentDescriptors}
      />,
    );
    const headingEls = getAllByRole("heading");
    expect(headingEls).toHaveLength(1);
    expect(headingEls[0]?.tagName).toEqual("H4");
    expect(queryByTestId("sub-strand-statement")).toBeNull();
  });

  test("hides the sub-strand's own heading, description and divider, but keeps the statement, when it duplicates its strand", () => {
    const { baseElement, getAllByRole, queryAllByRole, getByTestId } =
      renderWithTheme(
        <SubStrandCard
          baseUrl="#test"
          sectionId="ks1"
          subjectSlug="computing"
          subStrand={duplicateSubStrand}
          contentDescriptors={duplicateSubStrandContentDescriptors}
          subContentDescriptors={[]}
        />,
      );
    expect(queryAllByRole("heading")).toHaveLength(0);
    const statementEl = getByTestId("sub-strand-statement");
    expect(statementEl.tagName).toEqual("P");
    expect(statementEl.textContent).toEqual(
      "Pupils should be taught how to/about...",
    );

    const listEls = getAllByRole("list");
    expect(listEls).toHaveLength(1);

    expect(baseElement).toMatchSnapshot();
  });

  test("renders choice-set descriptors as history cards and the rest as the standard list", () => {
    const [choiceSet, standard] = contentDescriptors;
    const { baseElement, getAllByRole, getAllByTestId } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="history"
        subStrand={subStrandWithDescrption}
        contentDescriptors={[{ ...choiceSet!, type: "choice-set" }, standard!]}
        subContentDescriptors={subContentDescriptors}
      />,
    );

    expect(baseElement.textContent).toContain("Non-statutory");
    expect(getAllByTestId("oak-inline-banner")).toHaveLength(1);
    // The choice set's SCDs, then the standard list and its SCDs.
    expect(getAllByRole("list")).toHaveLength(3);
  });

  test("renders history descriptors that are not choice sets in the standard list", () => {
    const { baseElement, getAllByRole, queryByTestId } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="history"
        subStrand={subStrandWithDescrption}
        contentDescriptors={contentDescriptors}
        subContentDescriptors={subContentDescriptors}
      />,
    );

    expect(baseElement.textContent).not.toContain("Non-statutory");
    expect(queryByTestId("oak-inline-banner")).toBeNull();
    expect(getAllByRole("list")[0]?.tagName).toBe("UL");
  });

  test("renders word-list lemmas in a table instead of descriptor cards", () => {
    const { getAllByRole } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="languages"
        subStrand={subStrandWithDescrption}
        contentDescriptors={wordListContentDescriptors}
        subContentDescriptors={wordListSubContentDescriptors}
      />,
    );

    const [french] = getAllByRole("table");

    expect(
      within(french!)
        .getAllByRole("columnheader")
        .map((cell) => cell.textContent),
    ).toEqual(["English statutory word", "French"]);
    expect(
      within(french!)
        .getAllByRole("cell")
        .map((cell) => cell.textContent),
    ).toEqual(["Hello/Hi!", "Bonjour! Salut!"]);
  });

  test("renders phonemes in a phonics table with no descriptor cards", () => {
    const { getByRole, queryByRole } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks2&ks3"
        subjectSlug="languages"
        subStrand={subStrandWithDescrption}
        contentDescriptors={phonemeContentDescriptors}
        subContentDescriptors={[]}
      />,
    );

    const table = getByRole("table");
    expect(within(table).getByRole("rowheader").textContent).toBe(
      "/i/Synthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
    );
    expect(queryByRole("list")).toBeNull();
    expect(queryByRole("link")).toBeNull();
  });

  describe("phonics statement", () => {
    const renderPhonicsStatement = (
      subStrand: typeof subStrandWithDescrption,
    ) =>
      renderWithTheme(
        <SubStrandCard
          baseUrl="#test"
          sectionId="ks2&ks3"
          subjectSlug="languages"
          subStrand={subStrand}
          contentDescriptors={phonemeContentDescriptors}
          subContentDescriptors={[]}
        />,
      ).queryByTestId("sub-strand-statement")?.textContent;

    test("renders nothing when the sub-strand has no statement", () => {
      expect(renderPhonicsStatement(subStrandWithoutStatement)).toBeUndefined();
    });

    test("reads the sub-strand's own statement, same as any other sub-strand", () => {
      expect(renderPhonicsStatement(subStrandWithPhonicsStatement)).toBe(
        "Pupils should be taught about...",
      );
    });
  });

  // jsdom applies only the mobile-first base styles.
  describe("phonics on mobile", () => {
    const renderPhonics = () =>
      renderWithTheme(
        <SubStrandCard
          baseUrl="#test"
          sectionId="ks2&ks3"
          subjectSlug="languages"
          subStrand={subStrandWithDescrption}
          contentDescriptors={phonemeContentDescriptors}
          subContentDescriptors={[]}
        />,
      );

    test("spans the full width of the page, cancelling its 20px gutter", () => {
      const { container } = renderPhonics();
      const style = getComputedStyle(container.firstChild as HTMLElement);

      expect(style.marginLeft).toBe("-20px");
      expect(style.marginRight).toBe("-20px");
      expect(parseFloat(style.borderTopLeftRadius || "0")).toBe(0);
    });

    test("leaves other sub-strands inside the page's gutter", () => {
      const { container } = renderWithTheme(
        <SubStrandCard
          baseUrl="#test"
          sectionId="ks1"
          subjectSlug="computing"
          subStrand={subStrandWithDescrption}
          contentDescriptors={contentDescriptors}
          subContentDescriptors={subContentDescriptors}
        />,
      );

      expect(
        getComputedStyle(container.firstChild as HTMLElement).marginLeft,
      ).not.toBe("-20px");
    });
  });

  test("renders no info banner above a word list", () => {
    const { baseElement } = renderWithTheme(
      <SubStrandCard
        baseUrl="#test"
        sectionId="ks1"
        subjectSlug="languages"
        subStrand={subStrandWithDescrption}
        contentDescriptors={wordListContentDescriptors}
        subContentDescriptors={wordListSubContentDescriptors}
      />,
    );

    expect(baseElement.textContent).not.toContain(
      "teachers should choose a language",
    );
  });

  describe("science delivery banner", () => {
    const renderSubStrand = (subStrand: typeof subStrandWithDescrption) =>
      renderWithTheme(
        <SubStrandCard
          baseUrl="#test"
          sectionId="ks1"
          subjectSlug="biology"
          subStrand={subStrand}
          contentDescriptors={contentDescriptors}
          subContentDescriptors={subContentDescriptors}
        />,
      );

    test("shows the generic banner on an unscoped sub-strand of the shared strand", () => {
      const { baseElement } = renderSubStrand(
        subStrandDeliveredAcrossTheSciences,
      );

      expect(baseElement.textContent).toContain(
        "This content can be taught through any of the sciences (biology, chemistry or physics) in any year group within this key stage.",
      );
    });

    test("shows the discipline banner on a scoped sub-strand, even on that discipline's own page", () => {
      const { baseElement } = renderSubStrand(subStrandDeliveredWithinBiology);

      expect(baseElement.textContent).toContain(
        "This content must be taught within biology in any year group within this key stage.",
      );
    });

    test("renders no banner on a sub-strand of a single-discipline strand", () => {
      const { baseElement } = renderSubStrand(subStrandOfBiologyOnlyStrand);

      expect(baseElement.textContent).not.toContain("must be taught within");
      expect(baseElement.textContent).not.toContain("can be taught through");
    });

    test("renders no banner without delivery subjects", () => {
      const { baseElement } = renderSubStrand(subStrandWithDescrption);

      expect(baseElement.textContent).not.toContain("must be taught within");
      expect(baseElement.textContent).not.toContain("can be taught through");
    });

    test("does not add a heading, so the sub-strand h4 stays the only heading", () => {
      const { getAllByRole } = renderSubStrand(
        subStrandDeliveredAcrossTheSciences,
      );

      const headingEls = getAllByRole("heading");
      expect(headingEls).toHaveLength(1);
      expect(headingEls[0]?.tagName).toEqual("H4");
    });
  });

  // The descriptor's URL keeps the card's id as its hash, so pasting it lands
  // on this card behind the modal.
  describe.each([
    {
      layout: "standard",
      contentDescriptors,
      subContentDescriptors,
    },
    {
      layout: "choice-set",
      contentDescriptors: [
        fixtureContentDescriptor(
          { slug: "cd1", type: "choice-set", supporting_guidance: "Guidance" },
          { subStrandSlug: "test" },
        ),
      ],
      subContentDescriptors: [],
    },
  ])("in the $layout layout", (props) => {
    test("an Additional information link names its card in the descriptor's URL", () => {
      const openDescriptor = vi.fn();
      const { container, getAllByRole } = renderWithTheme(
        <ModalContext
          value={{
            isOpen: false,
            pendingDescriptor: null,
            openDescriptor,
            closeDescriptor: vi.fn(),
            ksOrYearSlug: "ks3",
          }}
        >
          <SubStrandCard
            baseUrl="/subjects/history/by-keystage/ks3"
            sectionId="ks3"
            subjectSlug="history"
            subStrand={subStrandWithDescrption}
            contentDescriptors={props.contentDescriptors}
            subContentDescriptors={props.subContentDescriptors}
          />
        </ModalContext>,
      );

      fireEvent.click(
        getAllByRole("link", { name: /additional information/i })[0]!,
      );

      const { url } = openDescriptor.mock.calls[0]![0];
      const card = container.firstChild as HTMLElement;
      expect(new URL(url, "http://localhost").hash).toBe(`#${card.id}`);
    });
  });
});
