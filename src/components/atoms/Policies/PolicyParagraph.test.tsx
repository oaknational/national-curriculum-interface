import { describe, expect, test } from "vitest";

import { PolicyParagraph } from "./PolicyParagraph";

import { renderWithTheme } from "@/utils/test";

describe("PolicyParagraph", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <PolicyParagraph>We use cookies to improve the service.</PolicyParagraph>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  test("renders its children as a paragraph", () => {
    const { getByText } = renderWithTheme(
      <PolicyParagraph>We use cookies to improve the service.</PolicyParagraph>,
    );

    const paragraph = getByText("We use cookies to improve the service.");
    expect(paragraph.tagName).toBe("P");
  });
});
