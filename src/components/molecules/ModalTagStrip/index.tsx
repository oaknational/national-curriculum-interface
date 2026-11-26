"use client";
import { OakFlex, OakTagFunctional } from "@oaknational/oak-components";

type ModalTagStripProps = {
  tags: string[];
};

export default function ModalTagStrip({ tags }: ModalTagStripProps) {
  return (
    <OakFlex $gap={"spacing-8"} $flexWrap="wrap" $alignItems="flex-start">
      {tags.map((tag) => (
        <OakTagFunctional key={tag} label={tag} $background={"bg-primary"} />
      ))}
    </OakFlex>
  );
}
