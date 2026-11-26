"use client";

import { usePathname } from "next/navigation";
import {
  OakBox,
  OakInformativeModal,
  OakSecondaryButton,
} from "@oaknational/oak-components";

import { SubjectsPanel } from "./SubjectsPanel";

import { track } from "@/analytics/track";
import { useMobileMenuState } from "@/hooks/useMobileMenuState";
import type { Subject, SubSubject } from "@/schemas";

const SUBJECTS_HEADING_ID = "mobile-top-nav-subjects-heading";

type MobileMenuProps = {
  subjects: Subject[];
  subsubjects: SubSubject[];
};

export function MobileMenu({ subjects, subsubjects }: MobileMenuProps) {
  const pathname = usePathname();
  const menu = useMobileMenuState(pathname);

  return (
    <OakBox>
      <OakSecondaryButton
        $borderStyle="none"
        iconName="hamburger"
        aria-label={
          menu.isOpen ? "Close navigation menu" : "Open navigation menu"
        }
        isTrailingIcon
        aria-expanded={menu.isOpen}
        aria-controls={menu.isOpen ? "mobile-top-nav" : undefined}
        onClick={() => {
          if (menu.isOpen) {
            menu.close();
          } else {
            track("subject_menu_opened", { menu: "mobile_panel" });
            menu.open();
          }
        }}
      >
        Menu
      </OakSecondaryButton>
      <OakInformativeModal
        isOpen={menu.isOpen}
        onClose={menu.close}
        closeOnBackgroundClick
        largeScreenMaxWidth={480}
        aria-labelledby={SUBJECTS_HEADING_ID}
        data-testid="top-nav-mobile-nav-modal"
      >
        <OakBox $width="100%" $mb="spacing-64" id="mobile-top-nav">
          <SubjectsPanel
            subjects={subjects}
            subsubjects={subsubjects}
            headingId={SUBJECTS_HEADING_ID}
          />
        </OakBox>
      </OakInformativeModal>
    </OakBox>
  );
}
