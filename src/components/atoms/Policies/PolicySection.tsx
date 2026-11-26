import { ReactNode } from "react";
import { OakFlex } from "@oaknational/oak-components";

export const PolicySection = ({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) => (
  <OakFlex
    as="section"
    id={id}
    aria-labelledby={`${id}-heading`}
    $flexDirection="column"
    $gap="spacing-16"
  >
    {children}
  </OakFlex>
);
