import { within } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { vowels } from "./fixtures";

import PhonicsTable from ".";

import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import { renderWithTheme } from "@/utils/test";

const renderTable = () =>
  renderWithTheme(<PhonicsTable label="Vowels" contentDescriptors={vowels} />);

const notAPhoneme = fixtureContentDescriptor(
  { slug: "listen-attentively", name: "inspect a synthetic display record" },
  { subStrandSlug: "vowels" },
);

describe("PhonicsTable", () => {
  test("heads the columns with the sound, then French, Spanish and German", () => {
    const { getAllByRole } = renderTable();

    expect(
      getAllByRole("columnheader").map((cell) => cell.textContent),
    ).toEqual([
      "Sound/PhonemeThe international phonetic alphabet (IPA) symbols are non-statutory guidance only",
      "French",
      "Spanish",
      "German",
    ]);
  });

  test("heads each row with the phoneme's symbol above its description", () => {
    const { getAllByRole } = renderTable();
    const [first, second] = getAllByRole("rowheader");

    expect(first!.textContent).toBe(
      "/i/Synthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
    );
    // The authored trailing space after the symbol is trimmed.
    expect(second!.textContent).toBe(
      "/i:/Synthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
    );
  });

  test("sets the graphemes apart from the examples beneath them", () => {
    const { getAllByRole } = renderTable();
    const [french] = getAllByRole("cell");

    expect(within(french!).getByText("i, î, y").tagName).toBe("SPAN");
    expect(
      within(french!).getByText("demo-french-1a, demo-french-1b").tagName,
    ).toBe("SPAN");
    expect(french!.textContent).toBe("i, î, ydemo-french-1a, demo-french-1b");
  });

  test("shows authored 'not used' text plainly", () => {
    const { getAllByRole } = renderTable();
    const german = getAllByRole("cell")[2]!;

    expect(german.textContent).toBe("not used in German");
    expect(within(german).getByText("not used in German")).toBe(german);
  });

  test("says 'not used' for a language with no variant", () => {
    const { getAllByRole } = renderTable();
    const [, , , french, spanish] = getAllByRole("cell");

    expect(french!.textContent).toBe("not used in French");
    expect(spanish!.textContent).toBe("not used in Spanish");
  });

  test("scrolls inside a focusable, labelled region", () => {
    const { getByRole } = renderTable();
    const region = getByRole("region", { name: "Vowels phonics table" });

    expect(region.getAttribute("tabindex")).toBe("0");
    expect(getComputedStyle(region).overflowX).toBe("auto");
    // Wider than a phone (spacing-640: 640px), so narrow screens scroll rather
    // than squash.
    expect(getComputedStyle(within(region).getByRole("table")).minWidth).toBe(
      "40rem",
    );
  });

  test("gives every column its mobile width", () => {
    const { getAllByRole } = renderTable();

    // jsdom applies only the mobile-first base styles (spacing-160: 160px).
    for (const heading of getAllByRole("columnheader")) {
      expect(getComputedStyle(heading).width).toBe("10rem");
    }
  });

  describe("scroll bar", () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    test("is left out when the whole table fits", () => {
      const { queryByTestId } = renderTable();

      expect(queryByTestId("scroll-indicator")).toBeNull();
    });

    test("sits above the table when it is too wide to fit", () => {
      // jsdom does no layout, so make every element report an overflow.
      vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(640);
      vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);
      const { getByTestId, getByRole } = renderTable();

      const indicator = getByTestId("scroll-indicator");
      const region = getByRole("region", { name: "Vowels phonics table" });
      expect(
        indicator.compareDocumentPosition(region) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  describe("scroll shadows", () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    // jsdom does no layout, so make every element report an overflow.
    function overflow(scrollLeft = 0) {
      vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(640);
      vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);
      vi.spyOn(Element.prototype, "scrollLeft", "get").mockReturnValue(
        scrollLeft,
      );
    }

    test("are left out when the whole table fits", () => {
      const { queryByTestId } = renderTable();

      expect(queryByTestId("scroll-shadow-left")).toBeNull();
      expect(queryByTestId("scroll-shadow-right")).toBeNull();
    });

    test("show on the right while more of the table is off that side", () => {
      overflow();
      const { queryByTestId, getByTestId } = renderTable();

      expect(queryByTestId("scroll-shadow-left")).toBeNull();
      expect(
        getByTestId("scroll-shadow-right").getAttribute("aria-hidden"),
      ).toBe("true");
    });

    test("show on the left once scrolled to the end", () => {
      overflow(340);
      const { queryByTestId, getByTestId } = renderTable();

      expect(
        getByTestId("scroll-shadow-left").getAttribute("aria-hidden"),
      ).toBe("true");
      expect(queryByTestId("scroll-shadow-right")).toBeNull();
    });
  });

  // jsdom applies only the mobile-first base styles.
  test("scrolls edge to edge on mobile, with a gutter either side of the bordered table", () => {
    const { getByRole } = renderTable();
    const region = getByRole("region", { name: "Vowels phonics table" });
    const table = within(region).getByRole("table");
    // Keywords such as jsdom's "medium" default count as no width.
    const width = (value: string) => parseFloat(value) || 0;

    // The scroll area itself is unframed, so it can meet the screen's edges...
    expect(width(getComputedStyle(region).borderLeftWidth)).toBe(0);
    expect(width(getComputedStyle(region).borderRightWidth)).toBe(0);

    // ...and the table carries the border, right edge included, so scrolling
    // to the end shows where it stops.
    let frame = table;
    while (
      frame !== region &&
      width(getComputedStyle(frame).borderRightWidth) === 0
    ) {
      frame = frame.parentElement!;
    }
    expect(frame).not.toBe(region);
    expect(width(getComputedStyle(frame).borderLeftWidth)).toBeGreaterThan(0);

    // A gutter inside the scroll area keeps the table off both edges.
    let gutter = frame.parentElement!;
    while (
      gutter !== region &&
      width(getComputedStyle(gutter).paddingRight) === 0
    ) {
      gutter = gutter.parentElement!;
    }
    expect(gutter).not.toBe(region);
    expect(getComputedStyle(gutter).paddingLeft).toBe(
      getComputedStyle(gutter).paddingRight,
    );
  });

  test("renders nothing without phonemes", () => {
    const { container } = renderWithTheme(
      <PhonicsTable label="Vowels" contentDescriptors={[]} />,
    );

    expect(container.innerHTML).toBe("");
  });

  test("leaves out descriptors that aren't phonemes", () => {
    const { getAllByRole } = renderWithTheme(
      <PhonicsTable
        label="Vowels"
        contentDescriptors={[...vowels, notAPhoneme]}
      />,
    );

    expect(getAllByRole("rowheader").map((cell) => cell.textContent)).toEqual([
      "/i/Synthetic phonics row 1. The cells contain invented display values, not pronunciation guidance.",
      "/i:/Synthetic phonics row 2. The cells contain invented display values, not pronunciation guidance.",
    ]);
  });

  test("renders nothing when none of its descriptors are phonemes", () => {
    const { container } = renderWithTheme(
      <PhonicsTable label="Vowels" contentDescriptors={[notAPhoneme]} />,
    );

    expect(container.innerHTML).toBe("");
  });

  // jsdom applies only the mobile-first base styles.
  test("sits on white on mobile, reaching the card's sides and foot", () => {
    const { container } = renderTable();
    const area = getComputedStyle(container.firstChild as HTMLElement);

    expect(area.backgroundColor).toBe("rgb(255, 255, 255)");
    // Cancels SubStrandCard's 20px padding on those three sides.
    expect(area.marginLeft).toBe("-20px");
    expect(area.marginRight).toBe("-20px");
    expect(area.marginBottom).toBe("-20px");
  });

  test("matches snapshot", () => {
    const { baseElement } = renderTable();
    expect(baseElement).toMatchSnapshot();
  });
});
