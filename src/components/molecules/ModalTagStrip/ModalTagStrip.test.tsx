import { describe, expect, test } from "vitest";

import ModalTagStrip from ".";

import { renderWithTheme } from "@/utils/test";

describe("ModalTagStrip", () => {
  test("renders all tags", () => {
    const { baseElement, getAllByText } = renderWithTheme(
      <ModalTagStrip
        tags={["Computing", "Year 3", "Key stage 2", "Algorithms", "Sorting"]}
      />,
    );
    expect(getAllByText("Computing")).toHaveLength(1);
    expect(getAllByText("Algorithms")).toHaveLength(1);
    expect(getAllByText("Sorting")).toHaveLength(1);
    expect(getAllByText("Year 3")).toHaveLength(1);
    expect(getAllByText("Key stage 2")).toHaveLength(1);
    expect(baseElement).toMatchSnapshot();
  });

  test("renders with only one tag", () => {
    const { baseElement, getAllByText } = renderWithTheme(
      <ModalTagStrip tags={["Computing"]} />,
    );
    expect(getAllByText("Computing")).toHaveLength(1);
    expect(baseElement).toMatchSnapshot();
  });

  test("renders nothing when no tags given", () => {
    const { baseElement } = renderWithTheme(<ModalTagStrip tags={[]} />);
    expect(baseElement).toMatchSnapshot();
  });
});
