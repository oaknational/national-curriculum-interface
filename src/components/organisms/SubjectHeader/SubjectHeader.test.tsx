import { describe, expect, test } from "vitest";
import { screen } from "@testing-library/react";

import SubjectHeader from ".";

import SubjectTabBar from "@/components/molecules/SubjectTabBar";
import { keyStageTabs } from "@/components/molecules/SubjectTabBar/SubjectTabBar.fixtures";
import { fixtureSubSubject } from "@/fixtures/builders/subsubject";
import { renderWithTheme } from "@/utils/test";

const subSubject = fixtureSubSubject(
  { slug: "maths", name: "Mathematics" },
  { subjectSlug: "maths" },
);

describe("SubjectHeader", () => {
  test("matches snapshot", async () => {
    const { baseElement } = renderWithTheme(
      <SubjectHeader
        titleRef={{ current: null }}
        subSubject={subSubject}
        tabsRef={{ current: null }}
        tabsTop={0}
      />,
    );

    await screen.findAllByText(subSubject.name);

    expect(screen.queryByRole("navigation", { name: "View by" })).toBeNull();

    expect(baseElement).toMatchSnapshot();
  });

  test("pins the tabs directly beneath the sticky title", async () => {
    renderWithTheme(
      <SubjectHeader
        titleRef={{ current: null }}
        subSubject={subSubject}
        tabsRef={{ current: null }}
        tabsTop={72}
        tabs={
          <SubjectTabBar
            tabs={keyStageTabs}
            label="Key stages and year groups"
          />
        }
      />,
    );

    const nav = await screen.findByRole("navigation", {
      name: "Key stages and year groups",
    });
    const stickyContainer = nav.parentElement!;

    expect(getComputedStyle(stickyContainer).position).toBe("sticky");
    expect(stickyContainer.style.top).toBe("72px");
  });
});
