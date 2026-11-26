import { describe, expect, test } from "vitest";
import { OakP } from "@oaknational/oak-components";

import Section from ".";

import { renderWithTheme } from "@/utils/test";

describe("Section", () => {
  const args = {
    title: "Section Title",
    body: "Section body",
    children: <OakP>This is a child component.</OakP>,
  };

  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <Section {...args} $background="bg-neutral" />,
    );

    expect(baseElement).toMatchSnapshot();
  });

  test("renders the title and body", () => {
    const { getByRole, getByText } = renderWithTheme(
      <Section {...args} $background="bg-neutral" />,
    );

    expect(getByRole("heading", { name: "Section Title" })).toBeTruthy();
    expect(getByText("Section body")).toBeTruthy();
  });
});
