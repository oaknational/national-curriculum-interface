import { beforeEach, describe, expect, test, vi } from "vitest";
import { act, fireEvent, screen } from "@testing-library/react";

import { TopNav } from ".";

import { renderWithTheme } from "@/utils/test";
import { fixtureSubject } from "@/fixtures/builders/subject";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("@/analytics/track", () => ({ track: trackMock }));

// Subjects must be created before subsubjects so generateId registers
// their IDs before fixtureSubSubject calls getIdForSlug on subjectSlug.
const artSubject = fixtureSubject({ slug: "art-and-design" });
const englishSubject = fixtureSubject({ slug: "english" });
const sciencesSubject = fixtureSubject({
  slug: "the-sciences",
  name: "The sciences",
});

const artSubSubject = fixtureSubSubject(
  { slug: "art-and-design" },
  { subjectSlug: "art-and-design" },
);
const englishSubSubject = fixtureSubSubject(
  { slug: "english" },
  { subjectSlug: "english" },
);
const dramaSubSubject = fixtureSubSubject(
  { slug: "drama" },
  { subjectSlug: "english" },
);
const biologySubSubject = fixtureSubSubject(
  { slug: "biology", name: "Biology" },
  { subjectSlug: "the-sciences" },
);
const chemistrySubSubject = fixtureSubSubject(
  { slug: "chemistry", name: "Chemistry" },
  { subjectSlug: "the-sciences" },
);

const subjects = [artSubject, englishSubject, sciencesSubject];
const subsubjects = [
  artSubSubject,
  englishSubSubject,
  dramaSubSubject,
  biologySubSubject,
  chemistrySubSubject,
];

const defaultProps = { subjects, subsubjects };

let mockScrollY = 0;
Object.defineProperty(window, "scrollY", {
  get: () => mockScrollY,
  configurable: true,
});

beforeEach(() => {
  mockScrollY = 0;
  trackMock.mockClear();
});

function openMobileMenu() {
  act(() => {
    fireEvent.click(
      screen.getByRole("button", { name: /open navigation menu/i }),
    );
  });
}

describe("MobileMenu", () => {
  test("opening the menu shows the subjects list without an extra step", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    openMobileMenu();

    const mobileMenu = document.getElementById("mobile-top-nav");
    expect(
      mobileMenu?.querySelector(
        'a[href="/subjects/art-and-design/by-keystage/overview"]',
      ),
    ).toBeTruthy();
    expect(
      Array.from(mobileMenu?.querySelectorAll("button") ?? []).some((button) =>
        /browse subjects|back to main navigation/i.test(
          button.textContent + (button.getAttribute("aria-label") ?? ""),
        ),
      ),
    ).toBe(false);
  });

  test("mobile menu dialog is labelled by the subjects heading", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    openMobileMenu();

    const heading = document.getElementById("mobile-top-nav-subjects-heading");
    expect(heading?.tagName).toBe("H2");
    expect(heading?.textContent).toBe("Subjects");
    expect(
      document.querySelector(
        '[aria-labelledby="mobile-top-nav-subjects-heading"]',
      ),
    ).toBeTruthy();
  });

  test("tracks a subject selected from the mobile subjects panel", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    openMobileMenu();
    const mobileMenu = document.getElementById("mobile-top-nav")!;
    fireEvent.click(
      Array.from(mobileMenu.querySelectorAll("a")).find(
        (link) => link.textContent === "Art and design",
      )!,
    );

    expect(trackMock).toHaveBeenCalledWith("navigation_selected", {
      destination_sub_subject: "art-and-design",
      link_text: "Art and design",
      link_url: "/subjects/art-and-design/by-keystage/overview",
      navigation_area: "mobile_subjects_panel",
    });
  });

  test("scrolling closes the open mobile menu after 30px", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const hamburger = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    act(() => {
      fireEvent.click(hamburger);
    });
    expect(hamburger.getAttribute("aria-expanded")).toBe("true");
    act(() => {
      mockScrollY = 49;
      fireEvent.scroll(window);
    });
    expect(hamburger.getAttribute("aria-expanded")).toBe("true");
    act(() => {
      mockScrollY = 50;
      fireEvent.scroll(window);
    });
    expect(hamburger.getAttribute("aria-expanded")).toBe("false");
  });

  test("hamburger button is rendered in the DOM", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    expect(
      screen.getByRole("button", { name: /open navigation menu/i }),
    ).toBeTruthy();
  });

  test("tracks opening the mobile menu, but not closing it", () => {
    renderWithTheme(<TopNav {...defaultProps} />);

    openMobileMenu();
    act(() => {
      fireEvent.click(
        screen.getByRole("button", {
          name: /close navigation menu/i,
          hidden: true,
        }),
      );
    });

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("subject_menu_opened", {
      menu: "mobile_panel",
    });
  });

  test("clicking hamburger sets aria-expanded", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const hamburger = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    expect(hamburger.getAttribute("aria-expanded")).toBe("false");
    act(() => {
      fireEvent.click(hamburger);
    });
    expect(hamburger.getAttribute("aria-expanded")).toBe("true");
  });

  test("subjects mobile panel is exposed as a labelled navigation landmark", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    openMobileMenu();
    expect(
      screen.getByRole("navigation", {
        name: "Subjects",
        hidden: true,
      }),
    ).toBeTruthy();
  });

  test("subjects mobile panel renders list items directly under the list", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    openMobileMenu();
    const subjectsNav = screen.getByRole("navigation", {
      name: "Subjects",
      hidden: true,
    });
    const subjectsList = subjectsNav.querySelector("ul");

    expect(subjectsList).toBeTruthy();
    expect(
      Array.from(subjectsList?.children ?? []).every(
        (child) => child.tagName === "LI",
      ),
    ).toBe(true);
  });

  test("subjects panel shows subject links with correct hrefs", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    openMobileMenu();
    const links = screen.getAllByRole("link", {
      name: /art and design/i,
      hidden: true,
    });
    expect(
      links.some(
        (l) =>
          l.getAttribute("href") ===
          "/subjects/art-and-design/by-keystage/overview",
      ),
    ).toBe(true);
  });
});

describe("TopNav", () => {
  test("desktop nav is labelled as the website navigation", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    expect(screen.getByRole("navigation", { name: "Website" })).toBeTruthy();
  });

  test("desktop nav items are grouped in an unordered list", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const subjectsButton = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });
    const subjectsItem = subjectsButton.closest("li");

    expect(subjectsItem).toBeTruthy();
    expect(subjectsItem?.parentElement?.tagName).toBe("UL");
  });

  test("renders Browse subjects button", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    expect(
      screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
    ).toBeTruthy();
  });

  test("dropdown buttons expose their controlled menu state", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const subjectsButton = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });

    expect(subjectsButton.getAttribute("aria-haspopup")).toBe("true");
    expect(subjectsButton.getAttribute("aria-controls")).toBe(
      "top-nav-subjects-menu",
    );
    expect(subjectsButton.getAttribute("aria-expanded")).toBe("false");

    act(() => {
      fireEvent.click(subjectsButton);
    });

    expect(subjectsButton.getAttribute("aria-expanded")).toBe("true");
    expect(document.getElementById("top-nav-subjects-menu")).toBeTruthy();
  });

  test("tracks opening the subjects dropdown, but not closing it", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const subjectsButton = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });

    act(() => {
      fireEvent.click(subjectsButton);
    });
    act(() => {
      fireEvent.click(subjectsButton);
    });

    expect(trackMock).toHaveBeenCalledExactlyOnceWith("subject_menu_opened", {
      menu: "desktop_dropdown",
    });
  });

  test("dropdown button contains Browse subjects text", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const subjectsButton = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });
    const subjectsButtonText = screen.getByText("Browse subjects");

    expect(subjectsButton.contains(subjectsButtonText)).toBe(true);
  });

  test("subjects dropdown is hidden by default", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    expect(screen.queryByText("Subjects")).toBeNull();
  });

  test("clicking Browse subjects opens the subjects dropdown", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    expect(screen.queryByText("Subjects")).not.toBeNull();
  });

  test("tracks a subject selected from the Browse subjects dropdown", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    fireEvent.click(
      screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
    );
    const menu = document.getElementById("top-nav-subjects-menu")!;
    fireEvent.click(
      Array.from(menu.querySelectorAll("a")).find(
        (link) => link.textContent === "Art and design",
      )!,
    );

    expect(trackMock).toHaveBeenCalledWith("navigation_selected", {
      destination_sub_subject: "art-and-design",
      link_text: "Art and design",
      link_url: "/subjects/art-and-design/by-keystage/overview",
      navigation_area: "browse_subjects_dropdown",
    });
  });

  test("subjects dropdown does not create an internal vertical scroller", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    const heading = screen.getByRole("heading", {
      name: /^subjects$/i,
      hidden: true,
    });
    expect(heading.parentElement?.style.overflowY).not.toBe("auto");
  });

  test("subjects dropdown panel is rendered with the correct id", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    expect(document.getElementById("top-nav-subjects-menu")).toBeTruthy();
  });

  test("subjects dropdown is an unordered list controlled by its nav button", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const subjectsButton = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });
    act(() => {
      fireEvent.click(subjectsButton);
    });
    const menu = document.getElementById("top-nav-subjects-menu");

    expect(menu?.tagName).toBe("UL");

    expect(subjectsButton.getAttribute("aria-controls")).toBe(
      "top-nav-subjects-menu",
    );
    expect(menu).toBeTruthy();
  });

  test("subjects dropdown links are represented as list items", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });

    const artLink = screen.getByRole("link", {
      name: /art and design/i,
      hidden: true,
    });
    const dramaLink = screen.getByRole("link", {
      name: /drama/i,
      hidden: true,
    });
    const subjectsMenu = document.getElementById("top-nav-subjects-menu");
    const artItem = artLink.closest("li");
    const dramaItem = dramaLink.closest("li");
    const dramaNestedList = dramaLink.closest("ul");

    expect(artItem?.parentElement?.tagName).toBe("UL");
    expect(dramaItem?.parentElement?.tagName).toBe("UL");
    expect(dramaNestedList).toBeTruthy();
    expect(dramaNestedList).not.toBe(subjectsMenu);
    expect(dramaNestedList?.parentElement?.tagName).toBe("LI");
  });

  test("clicking Browse subjects again closes the dropdown", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const btn = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });
    act(() => {
      fireEvent.click(btn);
    });
    act(() => {
      fireEvent.click(btn);
    });
    expect(screen.queryByText("Subjects")).toBeNull();
  });

  test("pressing Escape closes the open dropdown", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    expect(screen.queryByText("Subjects")).not.toBeNull();
    act(() => {
      fireEvent.keyDown(document, { key: "Escape" });
    });
    expect(screen.queryByText("Subjects")).toBeNull();
  });

  test("Escape from inside the dropdown returns focus to its trigger", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const trigger = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });
    act(() => {
      fireEvent.click(trigger);
    });
    const subjectLink = screen.getByRole("link", {
      name: /art and design/i,
      hidden: true,
    });
    act(() => {
      subjectLink.focus();
    });
    expect(document.activeElement).toBe(subjectLink);

    act(() => {
      fireEvent.keyDown(document, { key: "Escape" });
    });

    expect(screen.queryByText("Subjects")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  test("Escape from outside the nav closes the dropdown without moving focus", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    const outsideButton = document.createElement("button");
    document.body.appendChild(outsideButton);
    act(() => {
      outsideButton.focus();
    });

    act(() => {
      fireEvent.keyDown(document, { key: "Escape" });
    });

    expect(screen.queryByText("Subjects")).toBeNull();
    expect(document.activeElement).toBe(outsideButton);
    outsideButton.remove();
  });

  describe("focus leaving the open subjects dropdown", () => {
    function openSubjectsDropdown() {
      const trigger = screen.getByRole("button", {
        name: /browse subjects/i,
        hidden: true,
      });
      act(() => {
        fireEvent.click(trigger);
      });
      const menuLinks = Array.from(
        document.getElementById("top-nav-subjects-menu")!.querySelectorAll("a"),
      );
      return {
        trigger,
        firstLink: menuLinks.at(0)!,
        lastLink: menuLinks.at(-1)!,
      };
    }

    test("focus moving out of the nav closes the dropdown", () => {
      renderWithTheme(
        <div>
          <TopNav {...defaultProps} />
          <a href="/main-content">Main content</a>
        </div>,
      );
      const { lastLink } = openSubjectsDropdown();
      act(() => {
        lastLink.focus();
      });

      act(() => {
        screen.getByRole("link", { name: "Main content" }).focus();
      });

      expect(screen.queryByText("Subjects")).toBeNull();
    });

    test("focus moving within the nav keeps the dropdown open", () => {
      renderWithTheme(<TopNav {...defaultProps} />);
      const { trigger, firstLink } = openSubjectsDropdown();
      act(() => {
        trigger.focus();
      });

      act(() => {
        firstLink.focus();
      });

      expect(screen.queryByText("Subjects")).not.toBeNull();
    });

    test("focus being dropped without a new target keeps the dropdown open", () => {
      renderWithTheme(<TopNav {...defaultProps} />);
      const { lastLink } = openSubjectsDropdown();
      act(() => {
        lastLink.focus();
      });

      // What a click on the panel's background does: the link loses focus
      // but nothing else gains it.
      act(() => {
        lastLink.blur();
      });

      expect(screen.queryByText("Subjects")).not.toBeNull();
    });
  });

  test("subject links point to the correct by-keystage overview URL", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    const link = screen.getByRole("link", {
      name: /art and design/i,
      hidden: true,
    });
    expect(link.getAttribute("href")).toBe(
      "/subjects/art-and-design/by-keystage/overview",
    );
  });

  test("drama sub-subject link points to its own slug URL", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    const link = screen.getByRole("link", {
      name: /drama/i,
      hidden: true,
    });
    expect(link.getAttribute("href")).toBe(
      "/subjects/drama/by-keystage/overview",
    );
  });

  test("The sciences heading is not a link", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    const sciencesLinks = screen
      .queryAllByRole("link", { hidden: true })
      .filter((el) => el.textContent?.trim() === "The sciences");
    expect(sciencesLinks).toHaveLength(0);
    expect(screen.queryByText("The sciences")).not.toBeNull();
  });

  test("science sub-subjects link to their own slug URL", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    const biologyLink = screen.getByRole("link", {
      name: /biology/i,
      hidden: true,
    });
    expect(biologyLink.getAttribute("href")).toBe(
      "/subjects/biology/by-keystage/overview",
    );
  });

  test("scrolling the page closes the open dropdown after 250px", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    expect(screen.queryByText("Subjects")).not.toBeNull();
    act(() => {
      mockScrollY = 249;
      fireEvent.scroll(window);
    });
    expect(screen.queryByText("Subjects")).not.toBeNull();
    act(() => {
      mockScrollY = 250;
      fireEvent.scroll(window);
    });
    expect(screen.queryByText("Subjects")).toBeNull();
  });

  test("tabbing to a link that scrolls the page keeps the dropdown open", () => {
    renderWithTheme(<TopNav {...defaultProps} />);
    const trigger = screen.getByRole("button", {
      name: /browse subjects/i,
      hidden: true,
    });
    act(() => {
      fireEvent.click(trigger);
    });
    const lastLink = screen.getByRole("link", {
      name: /chemistry/i,
      hidden: true,
    });

    // Focusing an off-screen link makes the browser scroll it into view.
    act(() => {
      lastLink.focus();
      mockScrollY = 800;
      fireEvent.scroll(window);
    });
    expect(screen.queryByText("Subjects")).not.toBeNull();

    // Once focus is back outside the dropdown, scrolling closes it as usual.
    act(() => {
      trigger.focus();
      mockScrollY = 1200;
      fireEvent.scroll(window);
    });
    expect(screen.queryByText("Subjects")).toBeNull();
  });

  test("clicking outside the nav closes the open dropdown", () => {
    renderWithTheme(
      <div>
        <TopNav {...defaultProps} />
        <div data-testid="outside">outside</div>
      </div>,
    );
    act(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /browse subjects/i, hidden: true }),
      );
    });
    expect(screen.queryByText("Subjects")).not.toBeNull();
    act(() => {
      fireEvent.mouseDown(screen.getByTestId("outside"));
    });
    expect(screen.queryByText("Subjects")).toBeNull();
  });
});
