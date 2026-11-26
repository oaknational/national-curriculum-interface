import { screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import WordList from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureSubContentDescriptor } from "@/fixtures/builders/subContentDescriptor";

// A lemma's translations are its supporting guidance, ordered French, Spanish, German.
// Position identifies the language, so an untranslated word holds an empty entry rather
// than dropping one and shunting the languages along.
const lemmas = [
  fixtureSubContentDescriptor(
    {
      slug: "hello-hi",
      name: "Hello/Hi!",
      supporting_guidance: ["Bonjour! Salut!", "¡Hola!", "Hallo!"],
    },
    { contentDescriptorSlug: "greetings" },
  ),
  fixtureSubContentDescriptor(
    {
      slug: "step-parent",
      name: "step-parent",
      supporting_guidance: ["beau-parent (m)", "", "Stiefelternteil (n)"],
    },
    { contentDescriptorSlug: "greetings" },
  ),
];

// `hidden: true` throughout: these read the contents of a table already chosen by the
// caller, and one of the two layouts is always display:none. Which layout is exposed
// is asserted separately, below.
const headingsOf = (table: HTMLElement) =>
  within(table)
    .getAllByRole("columnheader", { hidden: true })
    .map((cell) => cell.textContent);

const rowsOf = (table: HTMLElement) =>
  within(table)
    .getAllByRole("row", { hidden: true })
    .slice(1)
    .map((row) =>
      within(row)
        .getAllByRole("cell", { hidden: true })
        .map((cell) => cell.textContent),
    );

describe("WordList", () => {
  test("renders nothing when there are no lemmas", () => {
    const { container } = renderWithTheme(
      <WordList subContentDescriptors={[]} />,
    );

    expect(container.children[0]).toBeUndefined();
  });

  test("carries both layouts in the markup", () => {
    renderWithTheme(<WordList subContentDescriptors={lemmas} />);

    expect(screen.getAllByRole("table", { hidden: true })).toHaveLength(4);
  });

  test("exposes only one layout to assistive technology", () => {
    renderWithTheme(<WordList subContentDescriptors={lemmas} />);

    expect(screen.getAllByRole("table")).toHaveLength(3);
  });

  test("hyphenates a lemma whose list stops short of every language", () => {
    renderWithTheme(
      <WordList
        subContentDescriptors={[
          fixtureSubContentDescriptor(
            {
              slug: "neighbour",
              name: "neighbour",
              supporting_guidance: ["voisin (m)"],
            },
            { contentDescriptorSlug: "greetings" },
          ),
        ]}
      />,
    );

    const [wide] = screen.getAllByRole("table", { hidden: true });

    expect(rowsOf(wide!)).toEqual([["neighbour", "voisin (m)", "-", "-"]]);
  });

  describe("the wide layout", () => {
    test("puts every language in one table", () => {
      renderWithTheme(<WordList subContentDescriptors={lemmas} />);

      const [wide] = screen.getAllByRole("table", { hidden: true });

      expect(headingsOf(wide!)).toEqual([
        "English statutory word",
        "French",
        "Spanish",
        "German",
      ]);
    });

    test("renders a row per lemma, hyphenating gaps", () => {
      renderWithTheme(<WordList subContentDescriptors={lemmas} />);

      const [wide] = screen.getAllByRole("table", { hidden: true });

      expect(rowsOf(wide!)).toEqual([
        ["Hello/Hi!", "Bonjour! Salut!", "¡Hola!", "Hallo!"],
        ["step-parent", "beau-parent (m)", "-", "Stiefelternteil (n)"],
      ]);
    });
  });

  // A four-column table would need horizontal scrolling on a phone or tablet, so
  // viewports below desktop get one table per language instead.
  describe("the per-language layout", () => {
    test("splits into french, then spanish, then german", () => {
      renderWithTheme(<WordList subContentDescriptors={lemmas} />);

      expect(screen.getAllByRole("table").map(headingsOf)).toEqual([
        ["English statutory word", "French"],
        ["English statutory word", "Spanish"],
        ["English statutory word", "German"],
      ]);
    });

    test("keeps the english word beside each language, hyphenating gaps", () => {
      renderWithTheme(<WordList subContentDescriptors={lemmas} />);

      const [, spanish] = screen.getAllByRole("table");

      expect(rowsOf(spanish!)).toEqual([
        ["Hello/Hi!", "¡Hola!"],
        ["step-parent", "-"],
      ]);
    });
  });
});
