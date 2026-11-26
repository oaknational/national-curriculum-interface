"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { OakBox, OakFlex, OakMaxWidth } from "@oaknational/oak-components";

import { DropdownContainer, NavBar, SubjectsDropdown } from "./DesktopNav";
import { MobileMenu } from "./MobileNav";

import { buildSubjectMap, setSubjectMap } from "@/analytics/subjectMap";
import { track } from "@/analytics/track";
import { useCloseOnWindowScroll } from "@/hooks/useCloseOnWindowScroll";
import type { Subject, SubSubject } from "@/schemas";

export type TopNavProps = {
  subjects: Subject[];
  subsubjects: SubSubject[];
};

type DropdownState = {
  key: "subjects";
  openedAt: string; // pathname when opened; mismatches on navigation, auto-closing the dropdown
} | null;

export function TopNav({ subjects, subsubjects }: TopNavProps) {
  const [dropdownState, setDropdownState] = useState<DropdownState>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Set while rendering, not in an effect, so analytics can name the parent
  // subject from the first page view (captured in an effect).
  const subjectMap = useMemo(
    () => buildSubjectMap(subjects, subsubjects),
    [subjects, subsubjects],
  );
  setSubjectMap(subjectMap);

  const openDropdown =
    dropdownState?.openedAt === pathname ? dropdownState.key : null;
  const closeDropdown = useCallback(() => setDropdownState(null), []);

  // Tabbing to an off-screen link scrolls the page, so don't close on scroll while focus is inside.
  const closeDropdownOnScroll = useCallback(() => {
    if (dropdownRef.current?.contains(document.activeElement)) return;
    closeDropdown();
  }, [closeDropdown]);

  useCloseOnWindowScroll({
    enabled: openDropdown !== null,
    onClose: closeDropdownOnScroll,
    thresholdPx: 250,
  });

  useEffect(() => {
    function handleMouseDown(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeDropdown();
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;

      /**
       * When a dropdown closes, return focus to its trigger (the one marked
       * expanded). Escape from outside the nav closes it without moving focus.
       */
      const nav = navRef.current;
      const focusWasInNav = !!nav?.contains(document.activeElement);
      const trigger = nav?.querySelector<HTMLElement>('[aria-expanded="true"]');

      closeDropdown();

      if (focusWasInNav) trigger?.focus();
    }
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeDropdown]);

  function handleNavBlur(e: React.FocusEvent<HTMLElement>) {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
      closeDropdown();
    }
  }

  function toggle(key: "subjects") {
    if (openDropdown !== key) {
      track("subject_menu_opened", { menu: "desktop_dropdown" });
    }
    setDropdownState((current) => {
      if (current?.key === key && current.openedAt === pathname) return null;
      return { key, openedAt: pathname };
    });
  }

  return (
    <OakBox
      as="nav"
      aria-label="Website"
      $position="relative"
      ref={navRef}
      onBlur={handleNavBlur}
    >
      <OakMaxWidth $flexDirection={"column"}>
        <OakFlex
          $alignItems="center"
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
        >
          <OakFlex $display={["none", "block"]}>
            <NavBar openDropdown={openDropdown} onToggle={toggle} />
          </OakFlex>
          <OakBox $display={["block", "none"]} $ml="auto">
            <MobileMenu subjects={subjects} subsubjects={subsubjects} />
          </OakBox>
        </OakFlex>
      </OakMaxWidth>
      {openDropdown && (
        <OakBox $display={["none", "block"]} ref={dropdownRef}>
          <DropdownContainer>
            {openDropdown === "subjects" && (
              <SubjectsDropdown subjects={subjects} subsubjects={subsubjects} />
            )}
          </DropdownContainer>
        </OakBox>
      )}
      <OakBox
        $bb="border-solid-m"
        $borderColor="border-neutral-lighter"
        $display={openDropdown ? "none" : "block"}
      />
    </OakBox>
  );
}
