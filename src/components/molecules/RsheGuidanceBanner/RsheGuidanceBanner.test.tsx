import { describe, expect, test } from "vitest";

import RsheGuidanceBanner from ".";

import { renderWithTheme } from "@/utils/test";

describe("RsheGuidanceBanner", () => {
  test("renders correctly", () => {
    const { baseElement, getByRole } = renderWithTheme(<RsheGuidanceBanner />);

    expect(baseElement.textContent).toContain(
      "This content should be used alongside the RSHE statutory guidance.",
    );

    const link = getByRole("link", { name: /Read the RSHE guidance/ });
    expect(link.getAttribute("href")).toBe(
      "https://www.gov.uk/government/publications/relationships-education-relationships-and-sex-education-rse-and-health-education",
    );
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noreferrer");

    expect(baseElement).toMatchSnapshot();
  });
});
