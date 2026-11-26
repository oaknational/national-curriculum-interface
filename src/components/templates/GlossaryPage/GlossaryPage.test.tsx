import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import GlossaryPage from ".";

import GlossaryModal from "@/components/molecules/GlossaryModal";
import { glossaryPageCopy } from "@/config/cms";
import { GlossaryProvider } from "@/context/Glossary";
import type { Glossary } from "@/schemas";
import { renderWithTheme } from "@/utils/test";

vi.mock("next/navigation", () => ({
  usePathname: () => "/subjects/english/glossary",
}));

const copy = glossaryPageCopy("english")!;

const glossary: Glossary[] = [
  {
    name: "Clause",
    description: "A group of words built around a verb.",
    examples: [
      "Sample 1 for the Clause glossary entry, created to demonstrate the examples display.",
    ],
    subjectId: "english-id",
  },
  {
    name: "Verb",
    description: "A word that describes an action.",
    examples: [],
    subjectId: "english-id",
  },
];

function renderPage() {
  return renderWithTheme(
    <GlossaryProvider
      glossary={glossary}
      subjectName="English"
      fullGlossaryHref="/subjects/english/glossary"
    >
      <GlossaryPage
        subjectSlug="english"
        subjectName="English"
        glossary={glossary}
        copy={copy}
      />
      <GlossaryModal />
    </GlossaryProvider>,
  );
}

function headingOutline() {
  return screen
    .getAllByRole("heading")
    .map((heading) => `${heading.tagName} ${heading.textContent}`);
}

describe("GlossaryPage", () => {
  test("has a hierarchical outline", () => {
    renderPage();

    expect(headingOutline()).toEqual([
      "H1 English glossary",
      "H2 Terms in definitions",
      "H2 Terms",
      "H3 Clause",
      "H4 Examples",
      "H3 Verb",
    ]);
  });

  test("leads back to the subject from its breadcrumbs", () => {
    renderPage();

    const breadcrumbs = screen.getByRole("navigation", { name: /breadcrumb/i });
    expect(
      within(breadcrumbs)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Home", "English", "English glossary"]);
    expect(
      within(breadcrumbs)
        .getByRole("link", { name: "English" })
        .getAttribute("href"),
    ).toBe("/subjects/english/by-keystage/overview");
  });

  test("lists each term with its definition and examples", () => {
    renderPage();

    const terms = [...screen.getByRole("list", { name: "Terms" }).children];
    expect(terms).toHaveLength(2);

    const clause = terms[0] as HTMLElement;
    expect(within(clause).getByRole("heading", { name: "Clause" }).id).toBe(
      "glossary-clause",
    );
    expect(
      within(clause).getByText(/A group of words built around a/),
    ).toBeTruthy();
    expect(
      within(within(clause).getByRole("list", { name: "Examples" })).getByText(
        "Sample 1 for the Clause glossary entry, created to demonstrate the examples display.",
      ),
    ).toBeTruthy();
  });

  test("terms in definitions open their definitions, without the full glossary link", () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "verb" }));

    const dialog = screen.getByRole("dialog", { name: "Glossary" });
    expect(within(dialog).getByRole("heading", { level: 3 }).textContent).toBe(
      "Verb",
    );
    expect(within(dialog).queryByRole("link")).toBeNull();
  });

  test("gives every element a unique id, whatever the terms are called", () => {
    // "C" and "C++" slug alike; "Terms" slugs to the terms heading's id.
    const terms = ["C", "C++", "Terms"].map((name) => ({
      name,
      description: "",
      examples: ["An example."],
      subjectId: "english-id",
    }));
    const { container } = renderWithTheme(
      <GlossaryProvider glossary={terms} subjectName="English">
        <GlossaryPage
          subjectSlug="english"
          subjectName="English"
          glossary={terms}
          copy={copy}
        />
      </GlossaryProvider>,
    );

    const ids = [...container.querySelectorAll("[id]")].map((el) => el.id);
    expect(ids).toHaveLength(new Set(ids).size);
  });
});
