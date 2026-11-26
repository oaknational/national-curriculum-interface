import { describe, expect, test } from "vitest";

import ContentColumn from ".";

import { renderWithTheme } from "@/utils/test";

describe("ContentColumn", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <ContentColumn>
        <p>Column content</p>
      </ContentColumn>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  test("caps the column at spacing-800 (50rem / 800px)", () => {
    const { getByText } = renderWithTheme(
      <ContentColumn>
        <p>Column content</p>
      </ContentColumn>,
    );

    const column = getByText("Column content").parentElement!;
    expect(getComputedStyle(column).maxWidth).toBe("50rem");
  });
});
