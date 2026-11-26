import {
  OakFlex,
  parseBorderRadius,
  parseColor,
} from "@oaknational/oak-components";
import styled, { css } from "styled-components";

export const ScrollRow = styled(OakFlex)`
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

/** How far each fade reaches over the end of the row. */
export const FADE_WIDTH_PX = 40;

/** Covers a sliver of tab left when the row and fade snap to different pixels. */
const FADE_OVERHANG_PX = 1;

const fade = css`
  position: absolute;
  width: ${FADE_WIDTH_PX + FADE_OVERHANG_PX}px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 150ms ease-out;

  &[data-shown] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  /* Keep a keyboard-focused tab's frame unobscured; clicks shouldn't hide fades. */
  :has(:focus-visible) > & {
    display: none;
  }

  @media (forced-colors: active) {
    display: none;
  }
`;

export const LeftFade = styled.div`
  ${fade}
  inset: 0 auto 0 -${FADE_OVERHANG_PX}px;
  background: linear-gradient(
    to left,
    transparent,
    ${parseColor("bg-neutral-stronger")}
  );
`;

export const RightFade = styled.div`
  ${fade}
  inset: 0 -${FADE_OVERHANG_PX}px 0 auto;
  background: linear-gradient(
    to right,
    transparent,
    ${parseColor("bg-neutral-stronger")}
  );
`;

const track = css`
  height: 7px;
  background: ${parseColor("bg-primary")};
`;

const thumb = css`
  width: 220px;
  height: 7px;
  border: 0;
  border-radius: ${parseBorderRadius("border-radius-m")};
  background: ${parseColor("border-neutral-stronger")};
`;

const focusRing = css`
  outline: 2px solid ${parseColor("border-primary")};
  outline-offset: 1px;
`;

/**
 * Spans the full width of the bar and sits over the foot of the tabs, so the
 * track reads as the page's own scrollbar rather than a control below them.
 */
export const ScrollControl = styled.input`
  appearance: none;
  display: block;
  position: absolute;
  width: 100%;
  height: 7px;
  padding: 0;
  margin: 0;
  background: transparent;
  cursor: pointer;

  /*
   * No z-index: a focused tab lifts itself to z-index 1 and must paint over
   * the bar, or the bar clips the bottom edge of its focus frame.
   */
  &::-webkit-slider-runnable-track {
    ${track}
  }

  &::-moz-range-track {
    ${track}
  }

  &::-webkit-slider-thumb {
    appearance: none;
    ${thumb}
  }

  &::-moz-range-thumb {
    ${thumb}
  }

  /*
   * Ring the thumb, not the control: an outline around a bar this wide draws a
   * full-width line above and below the tabs rather than an indicator.
   */
  &:focus-visible {
    outline: none;
  }

  /* WebKit drops back to the native thumb unless each rule restates it. */
  &:focus-visible::-webkit-slider-thumb {
    appearance: none;
    ${thumb}
    ${focusRing}
  }

  &:focus-visible::-moz-range-thumb {
    ${thumb}
    ${focusRing}
  }

  @media (forced-colors: active) {
    &::-webkit-slider-runnable-track {
      background: CanvasText;
    }

    &::-moz-range-track {
      background: CanvasText;
    }

    &::-webkit-slider-thumb {
      background: Highlight;
    }

    &::-moz-range-thumb {
      background: Highlight;
    }
  }
`;
