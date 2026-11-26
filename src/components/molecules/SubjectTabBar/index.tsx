"use client";

import { OakBox, OakMaxWidth } from "@oaknational/oak-components";
import { usePathname } from "next/navigation";
import { type RefObject, useEffect, useId, useRef, useState } from "react";

import { PreHydrationReveal, useRevealCurrentTab } from "./revealCurrentTab";
import { LeftFade, RightFade, ScrollControl, ScrollRow } from "./styles";

import { SubjectTab } from "@/components/atoms/SubjectTab";
import type { SubjectTabItem } from "@/utils/subject-tabs";

export type SubjectTabBarProps = {
  tabs: SubjectTabItem[];
  label: string;
};

/**
 * `usePathname` reports the URL as the browser holds it, so a slug containing a
 * character the browser percent-encodes (RSHE's comma, for one) arrives encoded
 * while the tab's href stays raw. Decode before comparing.
 */
function decodePathname(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

function isSelected(pathname: string, href: string): boolean {
  // Descriptor modals deep-link beneath the view
  // (`/ks3/content-descriptor/<slug>`); its tab stays selected while one is open.
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The row of tabs above a subject's content, linking to each view within a
 * category — key stages and year groups (or phases) for `by-keystage`, strands
 * for `by-strand`. Scrolls horizontally when the tabs outgrow the bar.
 */
export default function SubjectTabBar({ tabs, label }: SubjectTabBarProps) {
  const pathname = decodePathname(usePathname() ?? "");
  const rowRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ left: 0, max: 0 });
  const rowId = useId();
  const selectedHref = tabs.find((tab) => isSelected(pathname, tab.href))?.href;
  useRevealCurrentTab(rowRef, selectedHref);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const update = () => {
      const max = Math.max(0, row.scrollWidth - row.clientWidth);
      setScroll({ left: Math.max(0, Math.min(row.scrollLeft, max)), max });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    Array.from(row.children).forEach((child) => observer.observe(child));
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [tabs]);

  if (tabs.length === 0) return null;

  return (
    <OakBox
      as="nav"
      aria-label={label}
      data-testid="subject-tab-bar"
      $width="100%"
      $background="bg-neutral-stronger"
      style={{ borderTop: "1px solid white" }}
    >
      {/*
       * Keep the tabs flush with the divider and the bottom of the header.
       * SubjectTab draws its focus frame inside the full border box so the
       * scrolling container cannot clip it.
       */}
      <OakMaxWidth>
        <OakBox $position="relative">
          <OakBox $ph={["spacing-20", "spacing-40", "spacing-0"]}>
            {/*
             * The fades share a parent with the tabs alone: they hide while a tab
             * holds focus, and dragging the scrollbar must not count as that.
             */}
            <OakBox $position="relative">
              <ScrollRow
                ref={rowRef as RefObject<HTMLDivElement>}
                id={rowId}
                data-testid="tabs-row"
                tabIndex={-1}
                $pr="spacing-8"
                $overflowX="auto"
              >
                {tabs.map((tab) => (
                  <SubjectTab
                    key={tab.slug}
                    label={tab.label}
                    href={tab.href}
                    id={tab.slug}
                    type={tab.type}
                    selected={tab.href === selectedHref}
                  />
                ))}
              </ScrollRow>
              <PreHydrationReveal rowId={rowId} />
              <LeftFade
                aria-hidden="true"
                data-testid="tabs-left-fade"
                data-shown={scroll.left > 1 || undefined}
              />
              <RightFade
                aria-hidden="true"
                data-testid="tabs-right-fade"
                data-shown={scroll.max - scroll.left > 1 || undefined}
              />
            </OakBox>
          </OakBox>
          {scroll.max > 0 && (
            <ScrollControl
              type="range"
              aria-label={`Scroll ${label} tabs`}
              aria-valuetext={`${Math.round((scroll.left / scroll.max) * 100)}% scrolled`}
              min={0}
              max={scroll.max}
              value={scroll.left}
              onChange={(event) => {
                const left = Number(event.target.value);
                if (rowRef.current) rowRef.current.scrollLeft = left;
                setScroll((previous) => ({ ...previous, left }));
              }}
            />
          )}
        </OakBox>
      </OakMaxWidth>
    </OakBox>
  );
}
