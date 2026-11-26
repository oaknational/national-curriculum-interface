import { oakDefaultTheme, OakThemeProvider } from "@oaknational/oak-components";
import { fireEvent, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, onTestFinished, test, vi } from "vitest";

import { keyStageTabs, strandTabs } from "./SubjectTabBar.fixtures";

import SubjectTabBar from ".";

import { renderWithTheme } from "@/utils/test";

const mockedUsePathname = vi.mocked(usePathname);

function tabBarAt(pathname: string, tabs = keyStageTabs) {
  mockedUsePathname.mockReturnValue(pathname);
  return <SubjectTabBar tabs={tabs} label="Key stages and year groups" />;
}

function renderAt(pathname: string, tabs = keyStageTabs) {
  return renderWithTheme(tabBarAt(pathname, tabs));
}

function fadeShown(end: "left" | "right") {
  return screen.getByTestId(`tabs-${end}-fade`).hasAttribute("data-shown");
}

function currentTabNames() {
  return screen
    .getAllByRole("link")
    .filter((link) => link.getAttribute("aria-current") === "page")
    .map((link) => link.textContent);
}

beforeEach(() => {
  mockedUsePathname.mockReset();
});

describe("SubjectTabBar", () => {
  test("renders a labelled nav containing every tab", () => {
    renderAt("/subjects/mathematics/by-keystage/overview");

    const navigation = screen.getByRole("navigation", {
      name: "Key stages and year groups",
    });
    expect(navigation).toBeTruthy();
    expect(getComputedStyle(navigation.firstElementChild!).maxWidth).not.toBe(
      "none",
    );
    for (const tab of keyStageTabs) {
      expect(
        screen.getByRole("link", { name: tab.label }).getAttribute("href"),
      ).toBe(tab.href);
    }
  });

  test("marks only the tab matching the current path as the current page", () => {
    renderAt("/subjects/mathematics/by-keystage/ks2");

    expect(currentTabNames()).toEqual(["Key stage 2"]);
  });

  test("keeps the view's tab selected while a descriptor modal is open", () => {
    renderAt(
      "/subjects/mathematics/by-keystage/ks3/content-descriptor/place-value",
    );

    expect(currentTabNames()).toEqual(["Key stage 3"]);
  });

  test("does not select a tab whose href is only a string prefix of the path", () => {
    renderAt("/subjects/mathematics/by-keystage/ks1-extra");

    expect(currentTabNames()).toEqual([]);
  });

  test("matches a percent-encoded pathname against the raw href", () => {
    mockedUsePathname.mockReturnValue(
      "/subjects/relationships%2C-sex-and-health-education/by-strand/relationships",
    );
    renderWithTheme(
      <SubjectTabBar
        tabs={[
          {
            slug: "relationships",
            label: "Relationships",
            href: "/subjects/relationships,-sex-and-health-education/by-strand/relationships",
            type: "strand",
          },
        ]}
        label="Strands"
      />,
    );

    expect(currentTabNames()).toEqual(["Relationships"]);
  });

  test("renders strand tabs for the by-strand category", () => {
    renderAt("/subjects/mathematics/by-strand/number", strandTabs);

    expect(currentTabNames()).toEqual(["Number"]);
    expect(screen.getByRole("link", { name: "Algebra" })).toBeTruthy();
  });

  test("keeps the scroll row out of the tab sequence", () => {
    renderAt("/subjects/mathematics/by-keystage/overview");

    expect(screen.getByTestId("tabs-row").getAttribute("tabindex")).toBe("-1");
  });

  test("renders nothing when a subject has no views", () => {
    mockedUsePathname.mockReturnValue(
      "/subjects/mathematics/by-strand/overview",
    );
    const { container } = renderWithTheme(
      <SubjectTabBar tabs={[]} label="Strands" />,
    );

    expect(container.innerHTML).toBe("");
  });
});

describe("revealing the current tab", () => {
  const KS1 = "/subjects/mathematics/by-keystage/ks1";
  const KS3 = "/subjects/mathematics/by-keystage/ks3";
  const ROW = { left: 0, width: 400 };
  const TAB_WIDTH = 150;
  /** The scroll position that centres a tab at `left` in the unscrolled row. */
  const centred = (left: number) => left - (ROW.width - TAB_WIDTH) / 2;
  let tabLeft: number;
  let scrollTo: ReturnType<typeof vi.fn>;

  /*
   * jsdom does no layout: give the row an overflowing ROW.width viewport and
   * put the current tab, TAB_WIDTH wide, at `tabLeft` within it.
   */
  beforeEach(() => {
    tabLeft = 700;
    scrollTo = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollTo", {
      configurable: true,
      value: scrollTo,
    });
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(
      ROW.width,
    );
    vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(1000);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        const [left, width] =
          this.getAttribute("aria-current") === "page"
            ? [tabLeft, TAB_WIDTH]
            : [ROW.left, ROW.width];
        return DOMRect.fromRect({ x: left, y: 0, width, height: 40 });
      },
    );
    return () => {
      vi.restoreAllMocks();
      delete (HTMLElement.prototype as Partial<HTMLElement>).scrollTo;
    };
  });

  test("centres an off-screen current tab straight away on landing", () => {
    renderAt(KS3);

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({
      left: centred(700),
      behavior: "instant",
    });
  });

  test("still jumps when StrictMode repeats the landing effect", () => {
    // StrictMode only repeats effects when it wraps the root.
    renderWithTheme(tabBarAt(KS3), { reactStrictMode: true });

    expect(scrollTo).toHaveBeenCalledTimes(2);
    for (const [options] of scrollTo.mock.calls) {
      expect(options).toEqual({ left: centred(700), behavior: "instant" });
    }
  });

  test("positions the server-rendered row before hydration", () => {
    onTestFinished(() => {
      document.body.innerHTML = "";
    });
    document.body.innerHTML = renderToString(
      <OakThemeProvider theme={oakDefaultTheme}>
        {tabBarAt(KS3)}
      </OakThemeProvider>,
    );
    const script = document.querySelector("script");
    new Function(script!.textContent!)();

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({
      left: centred(700),
      behavior: "instant",
    });
    expect(scrollTo.mock.contexts[0]).toBe(screen.getByTestId("tabs-row"));
  });

  test("leaves the pre-hydration script out of a client-side render", () => {
    const { container } = renderAt(KS3);

    expect(container.querySelector("script")).toBeNull();
  });

  test("leaves the row alone when the current tab is already in view", () => {
    tabLeft = 100;
    renderAt(KS1);

    expect(scrollTo).not.toHaveBeenCalled();
  });

  test("leaves a tab flush with the start alone while the row is unscrolled", () => {
    tabLeft = 0;
    renderAt(KS1);

    expect(scrollTo).not.toHaveBeenCalled();
  });

  test("leaves a tab flush with the end alone once the row is scrolled there", () => {
    tabLeft = 100;
    const { rerender } = renderAt(KS1);
    screen.getByTestId("tabs-row").scrollLeft = 600;
    tabLeft = 250;
    rerender(tabBarAt(KS3));

    expect(scrollTo).not.toHaveBeenCalled();
  });

  test("glides to a tab chosen later", () => {
    tabLeft = 100;
    const { rerender } = renderAt(KS1);
    tabLeft = 380;
    rerender(tabBarAt(KS3));

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({
      left: centred(380),
      behavior: "smooth",
    });
  });

  test("jumps rather than glides when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query: string) =>
        ({
          matches: query === "(prefers-reduced-motion: reduce)",
        }) as MediaQueryList,
    );
    tabLeft = 100;
    const { rerender } = renderAt(KS1);
    tabLeft = 380;
    rerender(tabBarAt(KS3));

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({
      left: centred(380),
      behavior: "instant",
    });
  });
});

describe("overflow controls", () => {
  test("shows controls only for overflow and fades only the ends still to come", () => {
    renderAt("/subjects/mathematics/by-keystage/overview");
    const row = screen.getByTestId("tabs-row");
    expect(screen.queryByRole("slider")).toBeNull();
    Object.defineProperties(row, {
      clientWidth: { configurable: true, value: 400 },
      scrollWidth: { configurable: true, value: 1000 },
    });
    fireEvent(window, new Event("resize"));
    const slider = screen.getByRole("slider", {
      name: "Scroll Key stages and year groups tabs",
    });
    expect(slider.getAttribute("max")).toBe("600");
    expect(fadeShown("left")).toBe(false);
    expect(fadeShown("right")).toBe(true);
    fireEvent.change(slider, { target: { value: "600" } });
    expect(row.scrollLeft).toBe(600);
    expect(fadeShown("left")).toBe(true);
    expect(fadeShown("right")).toBe(false);
    row.scrollLeft = 100;
    fireEvent.scroll(row);
    expect((slider as HTMLInputElement).value).toBe("100");
    expect(fadeShown("left")).toBe(true);
    expect(fadeShown("right")).toBe(true);
    Object.defineProperty(row, "clientWidth", {
      configurable: true,
      value: 1200,
    });
    fireEvent(window, new Event("resize"));
    expect(screen.queryByRole("slider")).toBeNull();
    expect(fadeShown("left")).toBe(false);
    expect(fadeShown("right")).toBe(false);
  });
});
