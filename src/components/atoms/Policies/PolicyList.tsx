import { ReactNode } from "react";
import { OakLI, OakUL } from "@oaknational/oak-components";

export const PolicyList = ({
  items,
  nested = false,
  "aria-labelledby": ariaLabelledBy,
}: {
  items: ReactNode[];
  nested?: boolean;
  "aria-labelledby"?: string;
}) => {
  return (
    <OakUL
      $pl="spacing-0"
      $mt={nested ? "spacing-12" : "spacing-0"}
      aria-labelledby={ariaLabelledBy}
    >
      {items.map((item, index) => (
        <OakLI
          key={index}
          $ml="spacing-24"
          $mb={index === items.length - 1 ? "spacing-0" : "spacing-12"}
          $font={["body-2", "body-1"]}
          $listStyle="disc"
        >
          {item}
        </OakLI>
      ))}
    </OakUL>
  );
};
