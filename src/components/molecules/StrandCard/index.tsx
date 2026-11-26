"use client";
import { OakFlex, OakHeading } from "@oaknational/oak-components";
import { ReactNode, useContext } from "react";

import ProseText from "@/components/atoms/ProseText";
import { Strand } from "@/schemas";
import { StackedHeaderOffsetContext } from "@/context/StackedHeaderOffset";

export type StrandCardProps = {
  strand: Strand;
  children: ReactNode;
};
export default function StrandCard({ strand, children }: StrandCardProps) {
  const stackedHeaderOffset = useContext(StackedHeaderOffsetContext);
  return (
    <OakFlex $flexDirection={"column"} $gap={["spacing-20", "spacing-24"]}>
      <OakFlex
        $flexDirection={"column"}
        $gap={["spacing-12", "spacing-16"]}
        id={strand.slug}
        style={{ scrollMarginTop: stackedHeaderOffset + 16 }}
      >
        <OakHeading tag="h3" $font={["heading-5", "heading-4"]}>
          {strand.name}
        </OakHeading>
        {strand.description && <ProseText text={strand.description} />}
      </OakFlex>
      {children}
    </OakFlex>
  );
}
