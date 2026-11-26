import { describe, expect, test } from "vitest";
import { screen } from "@testing-library/react";

import ProseText from ".";

import { renderWithTheme } from "@/utils/test";

describe("ProseText", () => {
  test("renders each line as its own paragraph", () => {
    renderWithTheme(<ProseText text={"First line\nSecond line"} />);

    const paragraphs = screen.getAllByRole("paragraph");
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0]?.textContent).toBe("First line");
    expect(paragraphs[1]?.textContent).toBe("Second line");
  });

  // Paragraphs need their own container so their spacing doesn't depend on
  // whatever flex parent (and heading gap) they're rendered into.
  test("spaces paragraphs in their own column", () => {
    renderWithTheme(<ProseText text={"First line\nSecond line"} />);

    const [first, second] = screen.getAllByRole("paragraph");
    const container = first!.parentElement!;
    expect(second!.parentElement).toBe(container);

    const style = getComputedStyle(container);
    expect(style.display).toBe("flex");
    expect(style.flexDirection).toBe("column");
    expect(style.gap).toBe("1.25rem");
  });
});
