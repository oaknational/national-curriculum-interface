"use client";
import {
  OakBox,
  parseColor,
  parseDropShadow,
} from "@oaknational/oak-components";
import { useContext, type MouseEvent, type ReactNode } from "react";
import styled from "styled-components";

import { track } from "@/analytics/track";
import { GlossaryBeforeOpenContext, useGlossary } from "@/context/Glossary";

// A button, not a link: it opens a dialog rather than going anywhere. Styled
// to sit in the flow of the sentence it's part of. The resets are Oak props
// where they exist; this is only what Oak has no prop or token for.
const GlossaryTermButton = styled(OakBox)`
  font: inherit;
  color: inherit;
  cursor: pointer;
  text-decoration-style: dotted;
  text-decoration-skip-ink: none;
  text-decoration-thickness: 15%;

  /* Below the descenders, so the dots never cross g, p, y. */
  text-underline-position: under;
  text-decoration-color: ${parseColor("text-primary")};

  &:hover {
    text-decoration-color: currentcolor;
  }

  &:focus-visible {
    outline: none;
    box-shadow:
      ${parseDropShadow("drop-shadow-centered-lemon")},
      ${parseDropShadow("drop-shadow-centered-grey")};
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }

  @media (forced-colors: active) {
    &:focus-visible {
      outline: 2px solid Highlight;
    }
  }
`;

export default function GlossaryTerm({
  term,
  children,
}: {
  /** The glossary term's name, which may differ in case from the text. */
  term: string;
  children: ReactNode;
}) {
  const { openTerm } = useGlossary();
  const beforeOpen = useContext(GlossaryBeforeOpenContext);
  const onClick = (event: MouseEvent<HTMLElement>) => {
    track("glossary_term_opened", {
      glossary_term: term,
      // Only the descriptor modal provides `beforeOpen`; the other dialog a
      // term can sit in is the glossary modal.
      glossary_context: beforeOpen
        ? "descriptor_modal"
        : event.currentTarget.closest('[role="dialog"]')
          ? "glossary_modal"
          : "page",
    });
    openTerm(term, { returnFocusTo: beforeOpen?.() });
  };

  return (
    <GlossaryTermButton
      as="button"
      type="button"
      $display="inline"
      $ma="spacing-0"
      $pa="spacing-0"
      $ba="border-solid-none"
      $borderRadius="border-radius-xs"
      $background="transparent"
      $textAlign="inherit"
      $textDecoration="underline"
      aria-haspopup="dialog"
      data-testid="glossary-term"
      onClick={onClick}
    >
      {children}
    </GlossaryTermButton>
  );
}
