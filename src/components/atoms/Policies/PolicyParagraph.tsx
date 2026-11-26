import { ReactNode } from "react";
import { OakP } from "@oaknational/oak-components";

export const PolicyParagraph = ({
  children,
  bold,
}: {
  children: ReactNode;
  bold?: boolean;
}) => {
  return (
    <OakP $font={bold ? ["body-2-bold", "body-1-bold"] : ["body-2", "body-1"]}>
      {children}
    </OakP>
  );
};
