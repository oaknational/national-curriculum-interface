import { OakFlex, OakHeading } from "@oaknational/oak-components";
import { ReactNode, useContext } from "react";

import { StackedHeaderOffsetContext } from "@/context/StackedHeaderOffset";

type OverviewSectionProps = {
  id?: string;
  title: string;
  children: ReactNode;
};

export default function OverviewSection({
  id,
  title,
  children,
}: OverviewSectionProps) {
  const stackedHeaderOffset = useContext(StackedHeaderOffsetContext);
  return (
    <OakFlex
      id={id}
      style={{ scrollMarginTop: stackedHeaderOffset + 16 }}
      $flexDirection="column"
    >
      <OakHeading
        tag="h3"
        $font={["heading-5", "heading-4"]}
        $mb={["spacing-16", "spacing-24"]}
      >
        {title}
      </OakHeading>
      {children}
    </OakFlex>
  );
}
