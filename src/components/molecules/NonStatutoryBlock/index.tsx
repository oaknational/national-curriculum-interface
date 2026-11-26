"use client";
import { OakFlex, OakHeading } from "@oaknational/oak-components";

import PortableTextStem from "@/components/atoms/PortableTextStem";
import { nonStatutoryText } from "@/utils/descriptor";

type NonStatutoryBlockProps = {
  title: string;
  // an array since guidance became repeatable; string is the legacy shape
  value: string | string[] | null | undefined;
};

export default function NonStatutoryBlock({
  title,
  value,
}: NonStatutoryBlockProps) {
  const text = nonStatutoryText(value);
  if (!text) return null;

  return (
    <OakFlex
      $gap={"spacing-8"}
      $flexDirection={"column"}
      $borderRadius={"border-radius-s"}
      $ba={"border-solid-m"}
      $borderStyle={"dashed"}
      $borderColor={"border-neutral"}
      $pa={"spacing-16"}
    >
      <OakHeading tag="h6" $font={["heading-7", "heading-6"]} $ma={"spacing-0"}>
        {title}
      </OakHeading>
      <PortableTextStem $font={["body-2", "body-1"]} text={text} withGlossary />
    </OakFlex>
  );
}
