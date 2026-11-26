import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import GlossaryModal from ".";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import { GlossaryProvider } from "@/context/Glossary";
import type { Glossary } from "@/schemas";
import { renderWithTheme } from "@/utils/test";

const mockedPathname = vi.hoisted(() => ({ value: "/" }));
const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

vi.mock("next/navigation", () => ({
  usePathname: () => mockedPathname.value,
}));

const glossary: Glossary[] = [
  {
    name: "Clause",
    description: "A group of words built around a verb.",
    examples: [
      "Sample 1 for the Clause glossary entry, created to demonstrate the examples display.",
      "Sample 2 for the Clause glossary entry, created to demonstrate the examples display.",
    ],
    subjectId: "english-id",
  },
  {
    name: "Verb",
    description: "A word that describes an action. Every clause has a verb.",
    examples: [],
    subjectId: "english-id",
  },
];

function renderGlossary({
  text = "Write a clause.",
  fullGlossaryHref = "/subjects/english/glossary",
  withGlossary = true,
}: {
  text?: string;
  /** null for a sub-subject without a full glossary page */
  fullGlossaryHref?: string | null;
  withGlossary?: boolean;
} = {}) {
  return renderWithTheme(
    <GlossaryProvider
      glossary={glossary}
      subjectName="English"
      fullGlossaryHref={fullGlossaryHref ?? undefined}
    >
      <PortableTextStem text={text} withGlossary={withGlossary} />
      <GlossaryModal />
    </GlossaryProvider>,
  );
}

function openTerm(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
  return screen.getByRole("dialog", { name: "Glossary" });
}

describe("GlossaryModal", () => {
  beforeEach(() => {
    mockedPathname.value = "/subjects/english/by-strand/writing";
  });

  test("glossary terms in text are buttons that open a dialog", () => {
    renderGlossary();

    const term = screen.getByRole("button", { name: "clause" });
    expect(term.getAttribute("aria-haspopup")).toBe("dialog");
    expect(term.closest("p")?.textContent).toBe("Write a clause.");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("text is left alone without withGlossary", () => {
    renderGlossary({ withGlossary: false });
    expect(screen.queryByRole("button")).toBeNull();
  });

  test("text is left alone outside a provider", () => {
    renderWithTheme(<PortableTextStem text="Write a clause." withGlossary />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  test("shows the term, its definition and examples under hierarchical headings", () => {
    renderGlossary();
    const dialog = openTerm("clause");

    const title = within(dialog).getByRole("heading", { level: 2 });
    expect(title.textContent).toBe("Glossary");
    expect(within(dialog).queryByTestId("icon")).toBeNull();
    expect(
      within(dialog).getByRole("heading", { level: 3, name: "Clause" }),
    ).toBeTruthy();
    expect(
      within(dialog).getByText(/A group of words built around a/),
    ).toBeTruthy();
    expect(
      within(dialog).getByRole("heading", { level: 4, name: "Examples" }),
    ).toBeTruthy();

    const examples = within(dialog).getByRole("list", { name: "Examples" });
    expect(
      within(examples)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "Sample 1 for the Clause glossary entry, created to demonstrate the examples display.",
      "Sample 2 for the Clause glossary entry, created to demonstrate the examples display.",
    ]);
  });

  test("leaves out the Examples heading when there are none", () => {
    renderGlossary({ text: "Find the verb." });
    const dialog = openTerm("verb");

    expect(
      within(dialog).queryByRole("heading", { name: "Examples" }),
    ).toBeNull();
    expect(within(dialog).queryByRole("list")).toBeNull();
  });

  test("a term in a definition opens its own definition in the modal", () => {
    renderGlossary();
    const dialog = openTerm("clause");

    fireEvent.click(within(dialog).getByRole("button", { name: "verb" }));

    const swapped = screen.getByRole("dialog", { name: "Glossary" });
    const heading = within(swapped).getByRole("heading", { level: 3 });
    expect(heading.textContent).toBe("Verb");
    expect(document.activeElement).toBe(heading);
    // and back again, from the new definition
    expect(
      within(swapped).getByRole("button", { name: "clause" }),
    ).toBeTruthy();
  });

  test("a definition never links to its own term", () => {
    renderGlossary({ text: "Find the verb." });
    const dialog = openTerm("verb");

    expect(within(dialog).queryByRole("button", { name: "verb" })).toBeNull();
  });

  test("links to the full glossary", () => {
    renderGlossary();
    const dialog = openTerm("clause");

    const link = within(dialog).getByRole("link", {
      name: "Go to full glossary for English",
    });
    expect(link.getAttribute("href")).toBe("/subjects/english/glossary");

    fireEvent.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trackMock).toHaveBeenCalledWith("glossary_page_selected", {
      link_area: "glossary_modal",
      link_url: "/subjects/english/glossary",
    });
  });

  test("keeps the full glossary link in the footer, out of the scrolling content", () => {
    renderGlossary();
    const dialog = openTerm("clause");

    expect(
      within(dialog).getByRole("link", {
        name: "Go to full glossary for English",
      }),
    ).toBeTruthy();
    expect(
      within(within(dialog).getByTestId("modal-main-content")).queryByRole(
        "link",
      ),
    ).toBeNull();
  });

  test("hides the full glossary link on the full glossary page", () => {
    mockedPathname.value = "/subjects/english/glossary";
    renderGlossary();
    const dialog = openTerm("clause");

    expect(within(dialog).queryByRole("link")).toBeNull();
  });

  test("hides the full glossary link for sub-subjects without a page", () => {
    renderGlossary({ fullGlossaryHref: null });
    const dialog = openTerm("clause");

    expect(within(dialog).queryByRole("link")).toBeNull();
  });

  test("closes from the close button", () => {
    renderGlossary();
    const dialog = openTerm("clause");

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Close Modal" }),
    );

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("starts focus on the term, and returns it to the same trigger on close", async () => {
    renderGlossary();
    const trigger = screen.getByRole("button", { name: "clause" });
    trigger.focus();

    const dialog = openTerm("clause");
    await waitFor(() =>
      expect(document.activeElement).toBe(
        within(dialog).getByRole("heading", { level: 3 }),
      ),
    );

    fireEvent.keyDown(document.activeElement!, { key: "Escape" });

    expect(screen.queryByRole("dialog")).toBeNull();
    // the trigger is still the same element: opening the modal must not
    // remount the text it sits in
    expect(trigger.isConnected).toBe(true);
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  test("closes on the browser's Back or Forward button", () => {
    // The subject layout, and so the provider, stays mounted across pages.
    renderGlossary();
    openTerm("clause");

    fireEvent(window, new PopStateEvent("popstate"));

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  test("stays open when the address bar is rewritten, as the side modal does on closing", () => {
    const tree = () => (
      <GlossaryProvider glossary={glossary} subjectName="English">
        <PortableTextStem text="Write a clause." withGlossary />
        <GlossaryModal />
      </GlossaryProvider>
    );
    mockedPathname.value =
      "/subjects/english/by-strand/writing/content-descriptor/clauses";
    const { rerender } = renderWithTheme(tree());
    openTerm("clause");

    // history.replaceState updates usePathname, but isn't a navigation.
    mockedPathname.value = "/subjects/english/by-strand/writing";
    rerender(tree());

    expect(screen.getByRole("dialog", { name: "Glossary" })).toBeTruthy();
  });
});
