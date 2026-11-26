import { ReactNode } from "react";
import { OakFlex } from "@oaknational/oak-components";

/**
 * The centred, single-column layout used for long-form text pages such as
 * the policy pages and the subject glossary. Place it inside an
 * `OakMaxWidth` with `$justifyContent="center"` to centre it.
 */
export default function ContentColumn({ children }: { children: ReactNode }) {
  return (
    <OakFlex
      $flexDirection="column"
      $gap={["spacing-40", "spacing-56"]}
      $ph={["spacing-20", "spacing-40"]}
      $pt={["spacing-32", "spacing-48"]}
      $pb={["spacing-56", "spacing-64"]}
      $maxWidth="spacing-800"
      $width="100%"
    >
      {children}
    </OakFlex>
  );
}
