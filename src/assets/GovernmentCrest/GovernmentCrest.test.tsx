import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import GovernmentCrest from ".";

import { renderWithTheme } from "@/utils/test";

describe("GovernmentCrest", () => {
  test("renders the Crown copyright link with the crest asset", () => {
    renderWithTheme(<GovernmentCrest />);

    const crest = screen.getByRole("link", { name: "© Crown copyright" });

    expect(crest.getAttribute("href")).toBe(
      "https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/",
    );
    expect(crest.getAttribute("data-testid")).toBe("government-crest");
    expect(crest.getAttribute("style")).toContain(
      "background-size: 134px 106px",
    );
  });
});
