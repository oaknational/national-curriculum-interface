import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import Link from "next/link";

import { cookingByStrand } from "./SideNavLayout.fixtures";

import SideNavLayout from ".";

import TestPlaceholder from "@/components/atoms/TestPlaceholder";
import { Category } from "@/config/constants";
import { renderWithTheme } from "@/utils/test";

const viewBySwitcher = (
  <Link href="/subjects/computing/by-strand/overview">View by strands</Link>
);

const originalScrollIntoView = HTMLElement.prototype.scrollIntoView;

beforeEach(() => {
  HTMLElement.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  HTMLElement.prototype.scrollIntoView = originalScrollIntoView;
});

describe("SideNavLayout", () => {
  test("matches snapshot", () => {
    const { baseElement } = renderWithTheme(
      <SideNavLayout {...cookingByStrand} viewBySwitcher={viewBySwitcher}>
        <TestPlaceholder />
      </SideNavLayout>,
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("matches snapshot without a title", () => {
    const { baseElement } = renderWithTheme(
      <SideNavLayout
        menus={cookingByStrand.menus}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </SideNavLayout>,
    );
    expect(baseElement).toMatchSnapshot();
  });

  test("does not render a heading when no title is given", () => {
    const { queryByRole } = renderWithTheme(
      <SideNavLayout
        menus={cookingByStrand.menus}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </SideNavLayout>,
    );
    expect(queryByRole("heading", { level: 2 })).toBeNull();
  });

  test("renders the below-description slot between the description and the filters", () => {
    const { getByText } = renderWithTheme(
      <SideNavLayout
        {...cookingByStrand}
        description="Strand description"
        bannerSlot={<p>Top banner</p>}
        belowDescriptionSlot={<p>Below description</p>}
        filterSlot={<p>Filters</p>}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </SideNavLayout>,
    );
    const follows = (a: Element, b: Element) =>
      Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

    const topBanner = getByText("Top banner");
    const description = getByText("Strand description");
    const belowDescription = getByText("Below description");
    const filters = getByText("Filters");

    expect(follows(topBanner, description)).toBe(true);
    expect(follows(description, belowDescription)).toBe(true);
    expect(follows(belowDescription, filters)).toBe(true);
  });

  test("renders the banner slot above the menu and the content", () => {
    const { getByText, getAllByRole } = renderWithTheme(
      <SideNavLayout
        {...cookingByStrand}
        title={undefined}
        bannerSlot={<p>Top banner</p>}
        viewBySwitcher={viewBySwitcher}
      >
        <p>Page content</p>
      </SideNavLayout>,
    );
    const follows = (a: Element, b: Element) =>
      Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

    const topBanner = getByText("Top banner");
    const [firstMenuLink] = getAllByRole("link");

    expect(follows(topBanner, firstMenuLink!)).toBe(true);
    expect(follows(topBanner, getByText("Page content"))).toBe(true);
  });

  // The DOM order above is the desktop order; jsdom only applies the
  // mobile-first base styles, so this checks the mobile flip.
  test("shows the below-description slot under the filters on mobile", () => {
    const { getByText } = renderWithTheme(
      <SideNavLayout
        {...cookingByStrand}
        description="Strand description"
        belowDescriptionSlot={<p>Below description</p>}
        filterSlot={<p>Filters</p>}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </SideNavLayout>,
    );
    const filters = getByText("Filters");
    let wrapper = getByText("Below description").parentElement!;
    while (!wrapper.contains(filters)) wrapper = wrapper.parentElement!;

    expect(getComputedStyle(wrapper).flexDirection).toBe("column-reverse");
  });

  describe("focus after choosing a menu item", () => {
    function renderWithSections(hasInteractiveContent = true) {
      return renderWithTheme(
        <SideNavLayout
          menus={cookingByStrand.menus}
          viewBySwitcher={viewBySwitcher}
        >
          <section id="year2">
            <h3>Year 2</h3>
            {hasInteractiveContent && (
              <a href="/guidance">Additional information</a>
            )}
          </section>
        </SideNavLayout>,
      );
    }

    test("moves focus to the first interactive element in the chosen section", async () => {
      renderWithSections();

      const additionalInformation = screen.getByRole("link", {
        name: "Additional information",
      });
      fireEvent.click(screen.getAllByRole("link", { name: "Year 2" })[0]!);

      const section = document.getElementById("year2");
      await waitFor(() =>
        expect(document.activeElement).toBe(additionalInformation),
      );
      expect(section?.getAttribute("tabindex")).toBeNull();
    });

    test("moves focus to the heading when the chosen section has no interactive content", async () => {
      renderWithSections(false);

      fireEvent.click(screen.getAllByRole("link", { name: "Year 2" })[0]!);

      const heading = screen.getByRole("heading", { name: "Year 2" });
      await waitFor(() => expect(document.activeElement).toBe(heading));
      expect(heading.getAttribute("tabindex")).toBe("-1");
    });

    describe("strand titles", () => {
      const strandMenus = [
        {
          title: { id: "algorithms", text: "Algorithms", href: "#algorithms" },
          menuItems: [
            {
              id: "algorithms-design",
              text: "Design",
              href: "#algorithms-design",
            },
          ],
        },
        {
          title: { id: "networks", text: "Networks", href: "#networks" },
          menuItems: [
            {
              id: "networks-internet",
              text: "The internet",
              href: "#networks-internet",
            },
          ],
        },
      ];

      // Mirrors StrandCard: the title's id marks only the strand's heading,
      // and its links sit in the substrand cards that follow it.
      function renderStrands(firstStrandHasLinks = true) {
        return renderWithTheme(
          <SideNavLayout category={Category.BY_KEY_STAGE} menus={strandMenus}>
            <div>
              <div id="algorithms">
                <h3>Algorithms strand</h3>
              </div>
              <div id="algorithms-design">
                <h4>Design</h4>
                {firstStrandHasLinks && (
                  <a href="/design">Design additional information</a>
                )}
              </div>
            </div>
            <div>
              <div id="networks">
                <h3>Networks strand</h3>
              </div>
              <div id="networks-internet">
                <h4>The internet</h4>
                <a href="/internet">Internet additional information</a>
              </div>
            </div>
          </SideNavLayout>,
        );
      }

      test("moves focus to the first interactive element in the strand's substrands", async () => {
        renderStrands();

        fireEvent.click(
          screen.getAllByRole("link", { name: "Algorithms" })[0]!,
        );

        const additionalInformation = screen.getByRole("link", {
          name: "Design additional information",
        });
        await waitFor(() =>
          expect(document.activeElement).toBe(additionalInformation),
        );
      });

      test("moves focus to the strand heading rather than into the next strand", async () => {
        renderStrands(false);

        fireEvent.click(
          screen.getAllByRole("link", { name: "Algorithms" })[0]!,
        );

        const heading = screen.getByRole("heading", {
          name: "Algorithms strand",
        });
        await waitFor(() => expect(document.activeElement).toBe(heading));
      });
    });

    test("leaves focus alone for a section that is not on the page", () => {
      renderWithSections();
      const link = screen.getAllByRole("link", { name: "Year 1" })[0]!;

      fireEvent.click(link);

      expect(document.activeElement).not.toBe(link);
      expect(document.activeElement).toBe(document.body);
    });

    test("leaves focus alone for links that lead off the page", () => {
      renderWithSections();

      fireEvent.click(screen.getByRole("link", { name: "View by strands" }));

      expect(document.activeElement).toBe(document.body);
    });
  });

  test("renders each line of a multi-line description as its own paragraph", () => {
    const { baseElement } = renderWithTheme(
      <SideNavLayout
        {...cookingByStrand}
        title="Cooking"
        description={"First line\nSecond line"}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </SideNavLayout>,
    );

    const paragraphs = Array.from(baseElement.querySelectorAll("p")).map(
      (p) => p.textContent,
    );
    expect(paragraphs).toContain("First line");
    expect(paragraphs).toContain("Second line");
  });

  test("renders the view-by switcher after the side navigation", () => {
    renderWithTheme(
      <SideNavLayout
        menus={cookingByStrand.menus}
        viewBySwitcher={viewBySwitcher}
      >
        <TestPlaceholder />
      </SideNavLayout>,
    );

    const navigation = screen.getByRole("navigation", { name: "Primary" });
    const switcherLink = screen.getByRole("link", { name: "View by strands" });

    expect(
      navigation.compareDocumentPosition(switcherLink) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
