import { describe, expect, test } from "vitest";

import PhonicsGuidanceBanner from ".";

import { renderWithTheme } from "@/utils/test";

describe("PhonicsGuidanceBanner", () => {
  test("tells teachers to teach phonics alongside the other statutory content", () => {
    const { baseElement } = renderWithTheme(<PhonicsGuidanceBanner />);

    expect(baseElement.textContent).toContain(
      "To achieve this, teachers should teach phonics alongside the other statutory content for their chosen language at each key stage.",
    );
    expect(baseElement).toMatchSnapshot();
  });
});
