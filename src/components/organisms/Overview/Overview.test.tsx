import { describe, test, expect, vi, beforeEach } from "vitest";
import { fireEvent, within } from "@testing-library/react";

import Overview from ".";

import { fixtureStrand } from "@/fixtures/builders/strand";
import { renderWithTheme } from "@/utils/test";
import { MathHtmlProvider } from "@/context/MathHtml";
import { fixtureMathHtml } from "@/fixtures/builders/mathHtml";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

describe("Overview", () => {
  beforeEach(() => {
    trackMock.mockClear();
  });

  test("renders links to the subject strands", () => {
    const { getByRole } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        aims={[]}
        rationale=""
        tools_and_datasets=""
        strands={[
          fixtureStrand(
            { slug: "number", name: "Number" },
            { subSubjectSlug: "mathematics" },
          ),
        ]}
      />,
    );

    expect(getByRole("heading", { name: "Strands", level: 3 })).toBeTruthy();
    expect(getByRole("link", { name: "Number" }).getAttribute("href")).toBe(
      "/subjects/mathematics/by-strand/number",
    );
  });

  test("tracks a selected strand with its controlled destination details", () => {
    const { getByRole } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        aims={[]}
        rationale=""
        tools_and_datasets=""
        strands={[
          fixtureStrand(
            { slug: "number", name: "Number" },
            { subSubjectSlug: "mathematics" },
          ),
        ]}
      />,
    );

    fireEvent.click(getByRole("link", { name: "Number" }));

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("strand_selected", {
      strand_slug: "number",
      link_text: "Number",
      link_url: "/subjects/mathematics/by-strand/number",
    });
  });

  test("lays out strand links vertically with consistent spacing", () => {
    const { getByRole } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        aims={[]}
        rationale=""
        tools_and_datasets=""
        strands={[
          fixtureStrand(
            { slug: "number", name: "Number" },
            { subSubjectSlug: "mathematics" },
          ),
          fixtureStrand(
            { slug: "algebra", name: "Algebra" },
            { subSubjectSlug: "mathematics" },
          ),
        ]}
      />,
    );

    const styles = getComputedStyle(getByRole("list"));

    expect(styles.display).toBe("flex");
    expect(styles.flexDirection).toBe("column");
    expect(styles.gap).toBe("1.5rem");
    expect(styles.marginTop).toBe("1.5rem");
  });

  test("does not render the Strands section without content-bearing strands", () => {
    const { queryByRole } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        aims={[]}
        rationale=""
        tools_and_datasets=""
        strands={[]}
      />,
    );

    expect(queryByRole("heading", { name: "Strands", level: 3 })).toBeNull();
  });

  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        aims={["Test aim 1", "Test aim 2"]}
        rationale="Test rationale"
        tools_and_datasets="Test tools and data sets"
        strands={[]}
      />,
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("leaves out the aims lead-in for RSHE, which isn't national curriculum", () => {
    const { queryByText } = renderWithTheme(
      <Overview
        name="Relationships, sex and health education"
        slug="relationships-sex-and-health-education"
        rationale="Test rationale"
        aims={["Test aim 1"]}
        tools_and_datasets=""
        strands={[]}
      />,
    );
    expect(queryByText(/The national curriculum for/)).toBeNull();
    expect(queryByText("Test aim 1")).not.toBeNull();
  });

  test("renders tools/datasets on maths pages", () => {
    const { queryByText } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        rationale="Test rationale"
        aims={["Test aim 1"]}
        tools_and_datasets="Test tools and data sets"
        strands={[]}
      />,
    );
    expect(queryByText("Technological tools and data sets")).not.toBeNull();
  });

  test("hides tools/datasets on non-maths pages", () => {
    const { queryByText } = renderWithTheme(
      <Overview
        name="Physical education"
        slug="physical-education"
        rationale="Test rationale"
        aims={["Test aim 1"]}
        tools_and_datasets="Test tools and data sets"
        strands={[]}
      />,
    );
    expect(queryByText("Technological tools and data sets")).toBeNull();
  });

  test("renders subject_practices for any sub-subject that has them", () => {
    const { queryByText } = renderWithTheme(
      <Overview
        name="Languages"
        slug="languages"
        rationale="Test rationale"
        aims={["Test aim 1"]}
        tools_and_datasets=""
        subject_practices={{
          title: "",
          practices: [{ name: "Speaking", statements: ["Speak clearly"] }],
        }}
        strands={[]}
      />,
    );
    expect(queryByText("Subject practices")).not.toBeNull();
    expect(queryByText("Speak clearly")).not.toBeNull();
  });

  test("renders subject_practices content", () => {
    const { queryByText } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        rationale="Test rationale"
        aims={["Test aim 1"]}
        tools_and_datasets=""
        subject_practices={{
          title: "Custom practices title",
          intro: "Intro text",
          practices: [
            { name: "Problem solving", statements: ["Solve problems"] },
          ],
          notes: "Notes text",
        }}
        strands={[]}
      />,
    );
    expect(queryByText("Custom practices title")).not.toBeNull();
    expect(queryByText("Intro text")).not.toBeNull();
    expect(queryByText("Problem solving")).not.toBeNull();
    expect(queryByText("Solve problems")).not.toBeNull();
    expect(queryByText("Notes text")).not.toBeNull();
  });

  test("renders a lone practice statement as a paragraph, not a list", () => {
    const { getByText, queryByRole } = renderWithTheme(
      <Overview
        name="Physical education"
        slug="physical-education"
        rationale=""
        aims={[]}
        tools_and_datasets=""
        subject_practices={{
          title: "Physical activity areas",
          practices: [{ name: "Practice 1", statements: ["Only statement"] }],
        }}
        strands={[]}
      />,
    );

    expect(getByText("Only statement").tagName).toBe("P");
    expect(queryByRole("list")).toBeNull();
  });

  test("renders multiple practice statements as a bulleted list", () => {
    const { getByRole } = renderWithTheme(
      <Overview
        name="Mathematics"
        slug="mathematics"
        rationale=""
        aims={[]}
        tools_and_datasets=""
        subject_practices={{
          title: "Mathematical practices",
          practices: [
            {
              name: "Problem solving",
              statements: ["First statement", "Second statement"],
            },
          ],
        }}
        strands={[]}
      />,
    );

    const items = within(getByRole("list")).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual([
      "First statement",
      "Second statement",
    ]);
  });

  test("renders LaTeX in overview fields via MathJax", () => {
    const rationale = "Standard form $$A \times 10^n$$ appears here";
    const aim = "Understand $$\\frac{1}{2}$$ as a fraction";
    const { baseElement } = renderWithTheme(
      <MathHtmlProvider value={fixtureMathHtml([rationale, aim])}>
        <Overview
          name="Mathematics"
          slug="mathematics"
          rationale={rationale}
          aims={[aim]}
          tools_and_datasets="Test tools and data sets"
          strands={[]}
        />
      </MathHtmlProvider>,
    );
    // Each expression renders as the server's svg; raw $$...$$ must be gone
    expect(baseElement.querySelectorAll(".math > svg")).toHaveLength(2);
    expect(baseElement.textContent).not.toContain("$$");
  });

  test("reads each expression out by its spoken form, with the svg hidden", () => {
    const rationale = "Area is $$x^2$$ here";
    const { getByText, baseElement } = renderWithTheme(
      <MathHtmlProvider value={fixtureMathHtml([rationale])}>
        <Overview
          name="Mathematics"
          slug="mathematics"
          rationale={rationale}
          aims={[]}
          tools_and_datasets=""
          strands={[]}
        />
      </MathHtmlProvider>,
    );

    expect(getByText("x^2").closest("[aria-hidden]")).toBeNull();
    expect(
      baseElement.querySelector(".math")?.getAttribute("aria-hidden"),
    ).toEqual("true");
  });

  test("links to the full glossary from its own section", () => {
    const { getByRole } = renderWithTheme(
      <Overview
        name="English"
        slug="english"
        aims={[]}
        rationale=""
        tools_and_datasets=""
        strands={[]}
        glossaryHref="/subjects/english/glossary"
      />,
    );

    const heading = getByRole("heading", { name: "Glossary", level: 3 });
    expect(heading.closest("#glossary")).toBeTruthy();
    const link = getByRole("link", { name: "View English glossary" });
    expect(link.getAttribute("href")).toBe("/subjects/english/glossary");

    fireEvent.click(link);
    expect(trackMock).toHaveBeenCalledExactlyOnceWith(
      "glossary_page_selected",
      {
        link_area: "overview",
        link_url: "/subjects/english/glossary",
      },
    );
  });

  test("does not render the Glossary section without a glossary page", () => {
    const { queryByRole } = renderWithTheme(
      <Overview
        name="Music"
        slug="music"
        aims={[]}
        rationale=""
        tools_and_datasets=""
        strands={[]}
      />,
    );

    expect(queryByRole("heading", { name: "Glossary" })).toBeNull();
  });
});
