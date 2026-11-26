import { describe, expect, test, vi } from "vitest";
import { screen, within } from "@testing-library/react";

import SubjectLayout from ".";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { tabsByCategory } from "@/components/molecules/SubjectTabBar/SubjectTabBar.fixtures";
import { Category } from "@/config/constants";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import { renderWithTheme } from "@/utils/test";

const mockedPathname = vi.hoisted(() => ({ value: "/" }));

vi.mock("next/navigation", () => ({
  usePathname: () => mockedPathname.value,
}));

const subSubject = fixtureSubSubject(
  { slug: "maths", name: "Mathematics" },
  { subjectSlug: "maths" },
);

function layoutAt(pathname: string) {
  mockedPathname.value = pathname;
  return (
    <SubjectLayout subSubject={subSubject} tabsByCategory={tabsByCategory}>
      <TestPlaceholder />
    </SubjectLayout>
  );
}

function renderAt(pathname: string) {
  return renderWithTheme(layoutAt(pathname));
}

describe("SubjectLayout", () => {
  test("matches snapshot", async () => {
    const { baseElement } = renderAt(
      `/subjects/mathematics/${Category.BY_KEY_STAGE}/ks1`,
    );

    await screen.findAllByText(subSubject.name);

    expect(screen.queryByRole("navigation", { name: "View by" })).toBeNull();

    expect(baseElement).toMatchSnapshot();
  });

  test("shows the tabs for the category in the path", async () => {
    renderAt(`/subjects/mathematics/${Category.BY_STRAND}/number`);

    expect(
      await screen.findByRole("navigation", { name: "Strands" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("navigation", { name: "Key stages and year groups" }),
    ).toBeNull();
  });

  test("shows no tabs outside a category", async () => {
    renderAt("/subjects/mathematics");

    await screen.findAllByText(subSubject.name);

    expect(screen.queryByRole("navigation", { name: "Strands" })).toBeNull();
    expect(
      screen.queryByRole("navigation", { name: "Key stages and year groups" }),
    ).toBeNull();
  });

  test("gives each category's tabs a fresh row", async () => {
    const { rerender } = renderAt(
      `/subjects/mathematics/${Category.BY_KEY_STAGE}/ks1`,
    );
    const keyStageNav = await screen.findByRole("navigation", {
      name: "Key stages and year groups",
    });
    const keyStageRow = within(keyStageNav).getByTestId("tabs-row");
    keyStageRow.scrollLeft = 600;

    rerender(layoutAt(`/subjects/mathematics/${Category.BY_STRAND}/number`));

    const strandNav = await screen.findByRole("navigation", {
      name: "Strands",
    });
    const strandRow = within(strandNav).getByTestId("tabs-row");
    expect(strandRow).not.toBe(keyStageRow);
    expect(strandRow.scrollLeft).toBe(0);
  });
});
