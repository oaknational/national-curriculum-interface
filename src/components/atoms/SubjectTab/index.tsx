"use client";

import {
  OakSpan,
  parseColor,
  parseDropShadow,
} from "@oaknational/oak-components";
import Link from "next/link";
import styled, { css } from "styled-components";

import type { TabType } from "@/analytics/events";
import { track } from "@/analytics/track";

export type SubjectTabProps = {
  label: string;
  href: string;
  selected?: boolean;
  id: string;
  type: TabType;
};

export const focusVisibleStyles = css`
  position: relative;

  &:focus-visible:not(:active) {
    outline: none;
    z-index: 1;

    &::after {
      content: "";
      position: absolute;

      /* Include the 8px selection border in the focus frame. */
      inset: -8px 0 0;
      pointer-events: none;
      box-shadow:
        ${parseDropShadow("drop-shadow-centered-lemon")} inset,
        ${parseDropShadow("drop-shadow-centered-grey")} inset;
    }
  }

  @media (forced-colors: active) {
    &:focus-visible {
      outline: 2px solid Highlight;
      outline-offset: -2px;
    }
  }
`;

const TabLabel = styled(OakSpan)`
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  flex: 1;
  text-align: center;
  padding: 12px 24px;
`;

const TabLink = styled(Link)`
  ${focusVisibleStyles}
  display: inline-flex;
  justify-content: center;
  align-items: stretch;
  padding: 0;
  text-decoration: none;
  color: ${parseColor("text-subdued")};
  background: ${parseColor("bg-btn-secondary-disabled")};

  /* Hold full width so a crowded bar scrolls instead of wrapping the labels. */
  flex-shrink: 0;
  white-space: nowrap;
  border-top: 8px solid transparent;

  &[aria-current="page"] {
    background: ${parseColor("bg-btn-secondary")};
    color: ${parseColor("text-primary")};
    border-top-color: ${parseColor("border-neutral-stronger")};
  }

  &:hover {
    background: ${parseColor("bg-btn-secondary")};
  }
`;

export function SubjectTab({
  label,
  href,
  selected = false,
  id,
  type,
}: SubjectTabProps) {
  return (
    <TabLink
      href={href}
      aria-current={selected ? "page" : undefined}
      // SubjectLayout owns the page scroll on view change.
      scroll={false}
      onClick={() =>
        track("tab_selected", { tab_id: id, tab_text: label, tab_type: type })
      }
    >
      <TabLabel $font={["heading-7", "heading-7", "heading-6"]}>
        {label}
      </TabLabel>
    </TabLink>
  );
}
