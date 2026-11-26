"use client";
import {
  OakBox,
  OakFlex,
  OakHeading,
  OakModalCenter,
  OakSecondaryButton,
} from "@oaknational/oak-components";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";

import { track } from "@/analytics/track";
import GlossaryEntry from "@/components/molecules/GlossaryEntry";
import { useActiveGlossaryTerm, useGlossary } from "@/context/Glossary";

const GLOSSARY_TITLE_ID = "glossary-modal-title";
const GLOSSARY_TERM_ID = "glossary-modal-term";

// The term heading takes focus so it's read out, but isn't interactive, so
// it shouldn't look focused.
const GlossaryModalContent = styled(OakFlex)`
  #${GLOSSARY_TERM_ID}:focus {
    outline: none;
  }
`;

/** The open glossary term, in a centre modal. Render inside `<GlossaryProvider>`. */
export default function GlossaryModal() {
  const { closeTerm, subjectName, fullGlossaryHref } = useGlossary();
  const active = useActiveGlossaryTerm();
  const pathname = usePathname();
  const shownTermRef = useRef<string | null>(null);

  const termName = active?.term.name ?? null;
  // Focus starts on the term, not the modal's first control (a term in the
  // definition, or the full glossary link). Oak's heading types take neither a
  // ref nor tabIndex, hence the DOM calls. A layout effect, so the heading is
  // marked before the focus trap activates and picks its autofocus target.
  useLayoutEffect(() => {
    const heading = document.getElementById(GLOSSARY_TERM_ID);
    if (!termName || !heading) {
      shownTermRef.current = null;
      return;
    }
    heading.setAttribute("tabindex", "-1");
    heading.setAttribute("data-autofocus", "");
    // Opening a term from inside the modal swaps its content; the trap is
    // already active, so move focus to the new term so it's announced.
    if (shownTermRef.current && shownTermRef.current !== termName) {
      heading.focus();
    }
    shownTermRef.current = termName;
  }, [termName]);

  // Only mounted while open: the portal needs `document`.
  if (!active) return null;

  const showFullGlossaryLink =
    fullGlossaryHref !== undefined && pathname !== fullGlossaryHref;

  return (
    <OakModalCenter
      isOpen
      onClose={closeTerm}
      domContainer={document.body}
      footerSlot={
        showFullGlossaryLink && (
          <OakBox
            $pb="spacing-56"
            $ph={"spacing-56"}
            $pt={["spacing-0", "spacing-24"]}
          >
            <OakSecondaryButton
              element={Link}
              href={fullGlossaryHref}
              onClick={() => {
                track("glossary_page_selected", {
                  link_area: "glossary_modal",
                  link_url: fullGlossaryHref,
                });
                closeTerm();
              }}
              iconName="arrow-right"
              isTrailingIcon
              maxWidth="100%"
            >
              Go to full glossary for {subjectName}
            </OakSecondaryButton>
          </OakBox>
        )
      }
      returnFocus={() => {
        // Opened from a modal that has since closed: focus what opened that.
        if (active.returnFocusTo?.isConnected) {
          active.returnFocusTo.focus();
          return false;
        }
        return true;
      }}
      modalFlexProps={{
        role: "dialog",
        "aria-modal": true,
        "aria-labelledby": GLOSSARY_TITLE_ID,
      }}
    >
      <GlossaryModalContent
        $flexDirection="column"
        $width="100%"
        $pb={showFullGlossaryLink ? "spacing-32" : "spacing-56"}
      >
        <OakHeading
          id={GLOSSARY_TITLE_ID}
          tag="h2"
          $font={["heading-6", "heading-5"]}
          $mb="spacing-32"
        >
          Glossary
        </OakHeading>
        <GlossaryEntry
          term={active.term}
          headingTag="h3"
          headingId={GLOSSARY_TERM_ID}
        />
      </GlossaryModalContent>
    </OakModalCenter>
  );
}
