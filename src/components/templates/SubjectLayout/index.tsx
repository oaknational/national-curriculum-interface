"use client";
import {
  OakBox,
  OakBreadcrumbs,
  OakFlex,
  OakMaxWidth,
} from "@oaknational/oak-components";
import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

import type { SubSubject } from "@/schemas";
import SubjectHeader from "@/components/organisms/SubjectHeader";
import SubjectTabBar from "@/components/molecules/SubjectTabBar";
import useScrollToRef from "@/hooks/useScrollToRef";
import { StackedHeaderOffsetProvider } from "@/context/StackedHeaderOffset";
import useStack from "@/hooks/useStack";
import { Category } from "@/config/constants";
import type { SubjectTabsByCategory } from "@/utils/subject-tabs";

const CATEGORIES: string[] = [Category.BY_KEY_STAGE, Category.BY_STRAND];

/**
 * `/subjects/<subject>/<category>/<view>` — the category and view segments drive
 * which tabs are shown and when the page scrolls back to the top.
 */
function parsePath(pathname: string) {
  const [, , , categorySegment, viewSegment] = pathname.split("/");
  return {
    category: CATEGORIES.includes(categorySegment ?? "")
      ? (categorySegment as Category)
      : undefined,
    viewSegment,
  };
}

export default function SubjectLayout({
  subSubject,
  tabsByCategory,
  children,
}: {
  subSubject: SubSubject;
  tabsByCategory: SubjectTabsByCategory;
  children: ReactNode;
}) {
  const scrollPosRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const { category, viewSegment } = parsePath(usePathname() ?? "");

  // The tab bar sits between the sticky title and the content, so its height is
  // part of the offset everything below the header positions itself against.
  const [, tabsTop, scrollPosTop] = useStack([titleRef, tabsRef, scrollPosRef]);
  const stackedHeaderOffset = scrollPosTop ?? 0;

  useScrollToRef([category, viewSegment], scrollPosRef, scrollPosTop);

  const tabGroup = category ? tabsByCategory[category] : undefined;

  return (
    <OakFlex $flexDirection={"column"}>
      <OakFlex
        $pt={"spacing-24"}
        $pb={"spacing-8"}
        $background={"bg-neutral-stronger"}
      >
        <OakMaxWidth>
          <OakBox $ph={["spacing-20", "spacing-40", "spacing-0"]}>
            <OakBreadcrumbs
              breadcrumbs={[
                { text: "Home", href: "/" },
                { text: subSubject.name },
              ]}
            />
          </OakBox>
        </OakMaxWidth>
      </OakFlex>
      <SubjectHeader
        titleRef={titleRef}
        subSubject={subSubject}
        tabsRef={tabsRef}
        tabsTop={tabsTop ?? 0}
        tabs={
          tabGroup && (
            // Remount per category so the new row starts unscrolled.
            <SubjectTabBar
              key={category}
              tabs={tabGroup.tabs}
              label={tabGroup.label}
            />
          )
        }
      />
      <OakBox ref={scrollPosRef} />
      <StackedHeaderOffsetProvider value={stackedHeaderOffset}>
        {children}
      </StackedHeaderOffsetProvider>
    </OakFlex>
  );
}
