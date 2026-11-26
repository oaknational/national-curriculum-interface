import { describe, expect, test } from "vitest";

import DescriptorModalHeader from ".";

import { renderWithTheme } from "@/utils/test";

describe("DescriptorModalHeader", () => {
  test("renders descriptor context tags and content descriptor text", () => {
    const { baseElement, getByText, queryByText } = renderWithTheme(
      <DescriptorModalHeader
        contentDescriptorName="Use sequence, selection, and repetition in programs"
        subSubjectName="Computing"
        activeTabLabel="Key stage 2"
        strandName="Programming"
        subStrandName="Algorithms"
      />,
    );

    expect(getByText("Computing")).toBeTruthy();
    expect(getByText("Key stage 2")).toBeTruthy();
    expect(getByText("Programming")).toBeTruthy();
    expect(getByText("Algorithms")).toBeTruthy();
    expect(
      getByText("Use sequence, selection, and repetition in programs"),
    ).toBeTruthy();
    expect(queryByText("undefined")).toBeNull();
    expect(baseElement).toMatchSnapshot();
  });

  test("includes a Higher tag when isHigherDescriptor is true", () => {
    const { getByText } = renderWithTheme(
      <DescriptorModalHeader
        contentDescriptorName="Solve quadratic equations by factorising"
        subSubjectName="Maths"
        isHigherDescriptor
      />,
    );

    expect(getByText("Higher")).toBeTruthy();
  });

  test("omits the Higher tag when isHigherDescriptor is false", () => {
    const { queryByText } = renderWithTheme(
      <DescriptorModalHeader
        contentDescriptorName="Solve quadratic equations by factorising"
        subSubjectName="Maths"
      />,
    );

    expect(queryByText("Higher")).toBeNull();
  });
});
