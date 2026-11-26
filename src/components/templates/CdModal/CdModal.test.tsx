import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import CdModal from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import { GlossaryProvider } from "@/context/Glossary";
import { renderWithTheme } from "@/utils/test";

describe("CdModal", () => {
  test("renders descriptor context, text, and non-statutory guidance", () => {
    const { baseElement } = renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "sequencing",
            name: "Use sequence in programs",
            supporting_guidance: "Include unplugged examples before coding.",
          },
          { subStrandSlug: "algorithms" },
        )}
        subSubject={fixtureSubSubject(
          { slug: "computing", name: "Computing" },
          { subjectSlug: "computing" },
        )}
        strand={fixtureStrand(
          { slug: "programming", name: "Programming" },
          { subSubjectSlug: "computing" },
        )}
        subStrand={fixtureSubStrand(
          { slug: "algorithms", name: "Algorithms" },
          { strandSlug: "programming" },
        )}
        ksOrYearSlug="ks2"
      />,
    );

    expect(screen.getByText("Computing")).toBeTruthy();
    expect(screen.getByText("Key stage 2")).toBeTruthy();
    expect(screen.getByText("Programming")).toBeTruthy();
    expect(screen.getByText("Algorithms")).toBeTruthy();
    expect(screen.getByText("Use sequence in programs")).toBeTruthy();
    expect(screen.getByText("Non-statutory guidance")).toBeTruthy();
    expect(
      screen.getByText("Include unplugged examples before coding."),
    ).toBeTruthy();
    expect(baseElement).toMatchSnapshot();
  });

  test("its content is a keyboard-scrollable region with its own name", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", supporting_guidance: "Guidance" },
          { subStrandSlug: "algorithms" },
        )}
      />,
    );

    const region = screen.getByRole("region", {
      name: "Statement and guidance",
    });
    expect(region.getAttribute("tabindex")).toEqual("0");
  });

  test("renders non-statutory examples alongside guidance", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "sequencing",
            name: "Use sequence in programs",
            supporting_guidance: "Include unplugged examples before coding.",
            examples: "Sorting a hand of cards.",
          },
          { subStrandSlug: "algorithms" },
        )}
        ksOrYearSlug="ks2"
      />,
    );

    const headings = screen
      .getAllByRole("heading", { level: 6 })
      .map((heading) => heading.textContent);
    expect(headings).toEqual([
      "Non-statutory guidance",
      "Non-statutory examples",
    ]);
    expect(screen.getByText("Sorting a hand of cards.")).toBeTruthy();
  });

  test("renders examples on their own when there is no guidance", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "sequencing",
            name: "Use sequence in programs",
            examples: "Sorting a hand of cards.",
          },
          { subStrandSlug: "algorithms" },
        )}
        ksOrYearSlug="ks2"
      />,
    );

    expect(screen.queryByText("Non-statutory guidance")).toBeNull();
    expect(screen.getByText("Non-statutory examples")).toBeTruthy();
  });

  test("shows a Higher tag for a higher-tier content descriptor", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "sequencing",
            name: "Use sequence in programs",
            type: "higher",
          },
          { subStrandSlug: "algorithms" },
        )}
        ksOrYearSlug="ks4"
      />,
    );

    expect(screen.getByText("Higher")).toBeTruthy();
  });

  test("omits the Higher tag for a standard content descriptor", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", name: "Use sequence in programs" },
          { subStrandSlug: "algorithms" },
        )}
        ksOrYearSlug="ks4"
      />,
    );

    expect(screen.queryByText("Higher")).toBeNull();
  });

  // e.g. Chemistry's "Chemical substances": descriptors hang off the strand
  // itself, so its sub-strand mirrors the strand.
  test("tags the strand once when its sub-strand duplicates it", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "pure-substances", name: "Identify pure substances" },
          { subStrandSlug: "chemical-substances-7a978153" },
        )}
        strand={fixtureStrand(
          { slug: "chemical-substances", name: "Chemical substances" },
          { subSubjectSlug: "chemistry" },
        )}
        subStrand={fixtureSubStrand(
          {
            slug: "chemical-substances-7a978153",
            name: "Chemical substances",
            duplicatesStrand: true,
          },
          { strandSlug: "chemical-substances" },
        )}
        ksOrYearSlug="ks3"
      />,
    );

    expect(screen.getAllByText("Chemical substances")).toHaveLength(1);
  });

  test("renders neither block when the descriptor has no non-statutory text", () => {
    renderWithTheme(
      <CdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", name: "Use sequence in programs" },
          { subStrandSlug: "algorithms" },
        )}
        ksOrYearSlug="ks2"
      />,
    );

    expect(screen.queryAllByRole("heading", { level: 6 })).toHaveLength(0);
  });

  test("renders not found content when descriptor data is missing", () => {
    const { baseElement } = renderWithTheme(<CdModal />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("404");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
      "Page Not Found",
    );
    expect(baseElement).toMatchSnapshot();
  });

  describe("with a glossary", () => {
    const descriptor = fixtureContentDescriptor(
      {
        slug: "sequencing",
        name: "Use sequence in programs",
        supporting_guidance: [
          "Write an algorithm before coding.",
          "Debug the algorithm together.",
        ],
        examples: "Sorting cards is an algorithm.\nSo is a recipe.",
      },
      { subStrandSlug: "algorithms" },
    );
    const glossary = ["Sequence", "Algorithm"].map((name) => ({
      name,
      description: "",
      examples: [],
      subjectId: "computing-id",
    }));

    function renderModal(withProvider: boolean) {
      const modal = (
        <CdModal contentDescriptor={descriptor} ksOrYearSlug="ks2" />
      );
      return renderWithTheme(
        withProvider ? (
          <GlossaryProvider glossary={glossary} subjectName="Computing">
            {modal}
          </GlossaryProvider>
        ) : (
          modal
        ),
      );
    }

    test("highlights terms in the statement, guidance and examples", () => {
      renderModal(true);

      expect(screen.getAllByRole("button", { name: "sequence" })).toHaveLength(
        1,
      );
      // twice in guidance, once in examples
      expect(screen.getAllByRole("button", { name: "algorithm" })).toHaveLength(
        3,
      );
    });

    test("renders the same text and paragraphs as without a glossary", () => {
      const { container: without, unmount } = renderModal(false);
      const plain = {
        text: without.textContent,
        paragraphs: [...without.querySelectorAll("p")].map(
          (p) => p.textContent,
        ),
      };
      unmount();

      const { container: withGlossary } = renderModal(true);
      expect(withGlossary.textContent).toBe(plain.text);
      expect(
        [...withGlossary.querySelectorAll("p")].map((p) => p.textContent),
      ).toEqual(plain.paragraphs);
    });
  });
});
