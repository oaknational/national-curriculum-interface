import { ComponentProps, ReactNode } from "react";
import { OakHeading } from "@oaknational/oak-components";

export const PolicySubheading = ({
  id,
  children,
  tag = "h2",
}: {
  id: string;
  children: ReactNode;
  tag?: "h2" | "h3" | "h4";
}) => {
  const headings: Record<
    "h2" | "h3" | "h4",
    ComponentProps<typeof OakHeading>["$font"]
  > = {
    h2: ["heading-5", "heading-4"],
    h3: ["heading-6", "heading-5"],
    h4: ["heading-7", "heading-6"],
  };
  return (
    <OakHeading tag={tag} id={id} $font={headings[tag]}>
      {children}
    </OakHeading>
  );
};
