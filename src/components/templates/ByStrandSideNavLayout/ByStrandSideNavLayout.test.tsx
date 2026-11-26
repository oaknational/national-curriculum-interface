import { beforeEach, describe, expect, Mock, test } from "vitest";
import { useSearchParams } from "next/navigation";
import { screen } from "@testing-library/react";

import { ByStrandSideNavLayout } from ".";

import { basic } from "@/components/organisms/ByStrand/ByStrand.fixtures";
import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { renderWithTheme } from "@/utils/test";
import { fixtureSubStrand } from "@/fixtures/builders/subStrand";
import { fixtureContentDescriptor } from "@/fixtures/builders/contentDescriptor";
import ViewBySwitcher from "@/components/molecules/ViewBySwitcher";

const viewBySwitcher = (
  <ViewBySwitcher
    icon="class-grouping"
    href="/subjects/computing/by-keystage/overview"
    linkText="View by key stage"
    description="Find what to teach for a key stage"
    toViewMode="by_keystage"
  />
);

const rsheSubStrands = [
  fixtureSubStrand({ slug: "families" }, { strandSlug: "relationships" }),
  fixtureSubStrand({ slug: "online-safety" }, { strandSlug: "relationships" }),
];
const rsheContentDescriptors = [
  fixtureContentDescriptor(
    { slug: "cd-primary", keystage: "ks1&ks2" },
    { subStrandSlug: "families" },
  ),
  fixtureContentDescriptor(
    { slug: "cd-secondary", keystage: "ks3&ks4" },
    { subStrandSlug: "online-safety" },
  ),
];

describe("ByStrandSideNavLayout", () => {
  beforeEach(() => {
    (useSearchParams as Mock).mockReturnValue(new URLSearchParams());
  });

  test("shows all year and key-stage links with content when no sub-strand is selected", () => {
    const { baseElement } = renderWithTheme(
      <ByStrandSideNavLayout
        title={basic.strand.name}
        description={basic.strand.description}
        subStrands={basic.subStrands}
        contentDescriptors={basic.contentDescriptors}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </ByStrandSideNavLayout>,
    );

    expect(baseElement.textContent).toContain("Year 1");
    expect(baseElement.textContent).toContain("Year 2");
    expect(baseElement.textContent).toContain("Year 3");
  });

  test("only shows year and key-stage links with content for the selected sub-strand", () => {
    (useSearchParams as Mock).mockReturnValue(
      new URLSearchParams({
        subStrand: "substrand-2",
      }),
    );

    const { baseElement } = renderWithTheme(
      <ByStrandSideNavLayout
        title={basic.strand.name}
        description={basic.strand.description}
        subStrands={basic.subStrands}
        contentDescriptors={basic.contentDescriptors}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </ByStrandSideNavLayout>,
    );

    expect(baseElement.textContent).not.toContain("Year 1");
    expect(baseElement.textContent).not.toContain("Year 2");
    expect(baseElement.textContent).toContain("Year 3");
  });

  test("when grouped by phase, shows a single Phase group with Primary and Secondary buttons", () => {
    const { baseElement, getByRole } = renderWithTheme(
      <ByStrandSideNavLayout
        groupByPhase
        title="Relationships"
        description="desc"
        subStrands={rsheSubStrands}
        contentDescriptors={rsheContentDescriptors}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </ByStrandSideNavLayout>,
    );

    expect(baseElement.textContent).toContain("Phase");
    expect(baseElement.textContent).toContain("Primary");
    expect(baseElement.textContent).toContain("Secondary");
    // phase labels replace the raw key-stage labels
    expect(baseElement.textContent).not.toContain("Key stage 1 & 2");
    expect(baseElement.textContent).not.toContain("Key stage 3 & 4");

    expect(getByRole("link", { name: "Primary" }).getAttribute("href")).toBe(
      "#primary",
    );
    expect(getByRole("link", { name: "Secondary" }).getAttribute("href")).toBe(
      "#secondary",
    );
  });

  test("forwards the view-by switcher below its side navigation", () => {
    renderWithTheme(
      <ByStrandSideNavLayout
        title={basic.strand.name}
        subStrands={basic.subStrands}
        contentDescriptors={basic.contentDescriptors}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </ByStrandSideNavLayout>,
    );

    expect(
      screen.getByRole("link", { name: "View by key stage" }),
    ).toBeTruthy();
  });

  test("lists cross-phase content in a Contents nav", () => {
    const { baseElement } = renderWithTheme(
      <ByStrandSideNavLayout
        title="Phonics"
        subStrands={[
          fixtureSubStrand({ slug: "vowels" }, { strandSlug: "phonics" }),
        ]}
        contentDescriptors={[
          fixtureContentDescriptor(
            { slug: "phoneme-i", type: "phoneme", keystage: "ks2&ks3" },
            { subStrandSlug: "vowels" },
          ),
        ]}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </ByStrandSideNavLayout>,
    );

    expect(
      screen.getAllByRole("navigation", { name: "Contents" }),
    ).toHaveLength(1);
    expect(
      screen.getByRole("link", { name: "Key stages 2-3" }).getAttribute("href"),
    ).toBe("#ks2&ks3");
    expect(baseElement.textContent).not.toContain("crossPhase");
  });
});
