import { oakColorTokens } from "@oaknational/oak-components";

/**
 * A small solid triangle marking the end of a scroll bar. Drawn pointing
 * right and mirrored for the left end.
 */
export default function TriangleIcon({
  direction,
}: {
  direction: "left" | "right";
}) {
  return (
    <svg
      width="6"
      height="8"
      viewBox="0 0 6 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        ...(direction === "left" && { transform: "scaleX(-1)" }),
      }}
    >
      <path
        d="M0 7.1992V0.600219C0 0.116222 0.543588 -0.168592 0.941527 0.106904L5.34084 3.15259C5.67014 3.38056 5.68789 3.86101 5.37632 4.11267L0.977002 7.66596C0.584602 7.9829 0 7.7036 0 7.1992Z"
        fill={oakColorTokens.grey50}
      />
    </svg>
  );
}
