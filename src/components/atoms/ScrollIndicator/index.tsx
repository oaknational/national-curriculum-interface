"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import styled from "styled-components";

import TriangleIcon from "@/assets/TriangleIcon";

// The design fixes the thumb's size; Oak has no spacing tokens this small.
const Thumb = styled(OakBox)`
  width: 95px;
  height: 7px;
`;

export type ScrollIndicatorProps = {
  // How far the region has scrolled: 0 at the left edge, 1 at the right.
  progress: number;
};

/**
 * Sideways scroll bar showing a region's position. Display only, so hidden from
 * assistive technology.
 */
export default function ScrollIndicator({ progress }: ScrollIndicatorProps) {
  const position = `${progress * 100}%`;

  return (
    <OakFlex
      aria-hidden="true"
      data-testid="scroll-indicator"
      $alignItems={"center"}
      $gap={"spacing-8"}
    >
      <TriangleIcon direction="left" />
      <OakFlex $flexGrow={1}>
        <Thumb
          data-testid="scroll-indicator-thumb"
          $position={"relative"}
          $background={"bg-interactive-element1"}
          $borderRadius={"border-radius-s"}
          // Shifting back by the same share of its own width keeps the thumb
          // inside the track: flush left at 0, flush right at 1.
          style={{ left: position, transform: `translateX(-${position})` }}
        />
      </OakFlex>
      <TriangleIcon direction="right" />
    </OakFlex>
  );
}
