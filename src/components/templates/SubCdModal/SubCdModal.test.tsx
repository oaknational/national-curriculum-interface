import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import SubCdModal from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { fixtureStrand } from "@/fixtures/builders/strand";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import { GlossaryProvider } from "@/context/Glossary";
import { renderWithTheme } from "@/utils/test";

describe("SubCdModal", () => {
  test("renders parent descriptor context, sub descriptor text, and guidance", () => {
    const { baseElement } = renderWithTheme(
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          {
            slug: "sequencing",
            name: "Use sequence in programs",
            keystage: "ks2",
            yeargroup: "year5",
          },
          { subStrandSlug: "algorithms" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          {
            slug: "ordering-instructions",
            name: "Order instructions precisely",
            supporting_guidance: "Ask pupils to debug a swapped instruction.",
          },
          { contentDescriptorSlug: "sequencing" },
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
        ksOrYearSlug="year5"
      />,
    );

    expect(screen.getByText("Computing")).toBeTruthy();
    expect(screen.getByText("Year 5")).toBeTruthy();
    expect(screen.getByText("Programming")).toBeTruthy();
    expect(screen.getByText("Algorithms")).toBeTruthy();
    expect(screen.getByText("Use sequence in programs")).toBeTruthy();
    expect(screen.getByText("Order instructions precisely")).toBeTruthy();
    expect(screen.getByText("Non-statutory guidance")).toBeTruthy();
    expect(
      screen.getByText("Ask pupils to debug a swapped instruction."),
    ).toBeTruthy();
    expect(baseElement).toMatchSnapshot();
  });

  test("its content is a keyboard-scrollable region with its own name", () => {
    renderWithTheme(
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing" },
          { subStrandSlug: "algorithms" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          { slug: "ordering-instructions", supporting_guidance: "Guidance" },
          { contentDescriptorSlug: "sequencing" },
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
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", name: "Use sequence in programs" },
          { subStrandSlug: "algorithms" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          {
            slug: "ordering-instructions",
            name: "Order instructions precisely",
            supporting_guidance: "Ask pupils to debug a swapped instruction.",
            examples: "Reordering the steps of a recipe.",
          },
          { contentDescriptorSlug: "sequencing" },
        )}
        ksOrYearSlug="year5"
      />,
    );

    const headings = screen
      .getAllByRole("heading", { level: 6 })
      .map((heading) => heading.textContent);
    expect(headings).toEqual([
      "Non-statutory guidance",
      "Non-statutory examples",
    ]);
    expect(screen.getByText("Reordering the steps of a recipe.")).toBeTruthy();
  });

  test("renders examples on their own when there is no guidance", () => {
    renderWithTheme(
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", name: "Use sequence in programs" },
          { subStrandSlug: "algorithms" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          {
            slug: "ordering-instructions",
            name: "Order instructions precisely",
            examples: "Reordering the steps of a recipe.",
          },
          { contentDescriptorSlug: "sequencing" },
        )}
        ksOrYearSlug="year5"
      />,
    );

    expect(screen.queryByText("Non-statutory guidance")).toBeNull();
    expect(screen.getByText("Non-statutory examples")).toBeTruthy();
  });

  test("shows a Higher tag for a higher-tier sub-content descriptor", () => {
    renderWithTheme(
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", name: "Use sequence in programs" },
          { subStrandSlug: "algorithms" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          {
            slug: "ordering-instructions",
            name: "Order instructions precisely",
            type: "higher",
          },
          { contentDescriptorSlug: "sequencing" },
        )}
        ksOrYearSlug="ks4"
      />,
    );

    expect(screen.getByText("Higher")).toBeTruthy();
  });

  test("omits the Higher tag for a standard sub-content descriptor", () => {
    renderWithTheme(
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "sequencing", name: "Use sequence in programs" },
          { subStrandSlug: "algorithms" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          {
            slug: "ordering-instructions",
            name: "Order instructions precisely",
          },
          { contentDescriptorSlug: "sequencing" },
        )}
        ksOrYearSlug="ks4"
      />,
    );

    expect(screen.queryByText("Higher")).toBeNull();
  });

  // e.g. Music's "Listening and Discovering": a strand with a single
  // sub-strand of the same name.
  test("tags the strand once when its sub-strand duplicates it", () => {
    renderWithTheme(
      <SubCdModal
        contentDescriptor={fixtureContentDescriptor(
          { slug: "appraising", name: "Appraise music" },
          { subStrandSlug: "listening-and-discovering" },
        )}
        subContentDescriptor={fixtureSubContentDescriptor(
          { slug: "describing-music", name: "Describe what you hear" },
          { contentDescriptorSlug: "appraising" },
        )}
        strand={fixtureStrand(
          {
            slug: "listening-and-discovering",
            name: "Listening and Discovering",
          },
          { subSubjectSlug: "music" },
        )}
        subStrand={fixtureSubStrand(
          {
            slug: "listening-and-discovering",
            name: "Listening and Discovering",
            duplicatesStrand: true,
          },
          { strandSlug: "listening-and-discovering" },
        )}
        ksOrYearSlug="ks3"
      />,
    );

    expect(screen.getAllByText("Listening and Discovering")).toHaveLength(1);
  });

  test("renders not found content when descriptor data is missing", () => {
    const { baseElement } = renderWithTheme(<SubCdModal />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("404");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
      "Page Not Found",
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("highlights glossary terms in the sub-content descriptor and its guidance", () => {
    renderWithTheme(
      <GlossaryProvider
        glossary={[
          { name: "Loop", description: "", examples: [], subjectId: "1" },
        ]}
        subjectName="Computing"
      >
        <SubCdModal
          contentDescriptor={fixtureContentDescriptor(
            { slug: "sequencing", name: "Use sequence in programs" },
            { subStrandSlug: "algorithms" },
          )}
          subContentDescriptor={fixtureSubContentDescriptor(
            {
              slug: "loops",
              name: "Use a loop",
              supporting_guidance: "Start with a loop that repeats twice.",
            },
            { contentDescriptorSlug: "sequencing" },
          )}
          ksOrYearSlug="ks2"
        />
      </GlossaryProvider>,
    );

    expect(screen.getAllByRole("button", { name: "loop" })).toHaveLength(2);
  });
});
