"use client";
import { OakFlex } from "@oaknational/oak-components";

import { HIGHER_TAG_LABEL } from "@/config/constants";
import ModalTagStrip from "@/components/molecules/ModalTagStrip";
import PortableTextStem from "@/components/atoms/PortableTextStem";

type DescriptorModalHeaderProps = {
  contentDescriptorName: string;
  subSubjectName?: string;
  activeTabLabel?: string;
  strandName?: string;
  subStrandName?: string;
  isHigherDescriptor?: boolean;
};

export default function DescriptorModalHeader({
  contentDescriptorName,
  subSubjectName,
  activeTabLabel,
  strandName,
  subStrandName,
  isHigherDescriptor = false,
}: DescriptorModalHeaderProps) {
  const tags = [
    subSubjectName,
    activeTabLabel,
    strandName,
    subStrandName,
    isHigherDescriptor && HIGHER_TAG_LABEL,
  ].filter((tag): tag is string => Boolean(tag));

  return (
    <OakFlex $flexDirection="column" $gap={"spacing-20"}>
      <ModalTagStrip tags={tags} />
      <PortableTextStem
        $font={["body-2", "body-1"]}
        text={contentDescriptorName}
        withGlossary
      />
    </OakFlex>
  );
}
