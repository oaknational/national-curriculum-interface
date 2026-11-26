"use client";
import {
  OakFlex,
  OakLink,
  OakTagFunctional,
} from "@oaknational/oak-components";
import { useContext } from "react";
import styled from "styled-components";

import { HIGHER_TAG_LABEL } from "@/config/constants";
import {
  isHigherDescriptor,
  nonStatutoryText,
  statementLabel,
} from "@/utils/descriptor";
import { stemToLabel } from "@/utils/portableText";
import PortableTextStem from "@/components/atoms/PortableTextStem";
import { ModalContext } from "@/components/molecules/Modal";
import { useMathHtml } from "@/context/MathHtml";

type Descriptor = {
  slug: string;
  name: string;
  connector?: string | null;
  type: string;
  supporting_guidance?: string | string[] | null;
  examples?: string | string[] | null;
};

type ContentDescriptorCardProps = {
  baseUrl: string;
  subjectSlug: string;
  descriptor: Descriptor;
  pathSegment: "content-descriptor" | "sub-content-descriptor";
  showBorderBottom?: boolean;
  /** The id of the substrand card it sits in: the hash of the modal's URL. */
  subStrandId: string;
  background?: "bg-primary" | "bg-neutral";
  wordList?: React.ReactNode;
};

const DescriptorFooter = styled(OakFlex)`
  @media (max-width: 950px) {
    flex-direction: column;
  }
`;

const AdditionalInformationWrapper = styled(OakFlex)`
  @media (max-width: 950px) {
    justify-content: flex-start;
  }
`;

export default function ContentDescriptorCard({
  baseUrl,
  subjectSlug,
  descriptor,
  pathSegment,
  showBorderBottom = true,
  subStrandId,
  background = "bg-primary",
  wordList,
}: ContentDescriptorCardProps) {
  const { openDescriptor } = useContext(ModalContext);
  const mathHtml = useMathHtml();

  const descriptorUrl = `${baseUrl}/${pathSegment}/${descriptor.slug}`;
  const hasAdditionalInformation = Boolean(
    nonStatutoryText(descriptor.supporting_guidance) ||
    nonStatutoryText(descriptor.examples),
  );

  const onNavigate = (e: React.MouseEvent) => {
    e.preventDefault();
    openDescriptor({
      slug: descriptor.slug,
      name: statementLabel(descriptor, mathHtml),
      cdType: pathSegment,
      subjectSlug,
      url: `${descriptorUrl}#${subStrandId}`,
    });
  };

  return (
    <OakFlex
      $flexGrow={1}
      $background={background}
      $pa={["spacing-16", "spacing-32"]}
      $flexDirection={"column"}
      $gap={["spacing-20", "spacing-12", "spacing-12"]}
      $bb={showBorderBottom ? "border-solid-m" : "border-solid-none"}
      $borderColor={"border-neutral-lighter"}
    >
      {isHigherDescriptor(descriptor) && (
        <OakFlex>
          <OakTagFunctional $background="bg-neutral" label={HIGHER_TAG_LABEL} />
        </OakFlex>
      )}
      <PortableTextStem
        $font={["body-2", "body-1"]}
        text={descriptor.name}
        withGlossary
      />

      {wordList}

      {hasAdditionalInformation && (
        <DescriptorFooter
          $font={"heading-light-7"}
          $flexWrap={"wrap"}
          $justifyContent={"flex-end"}
          $columnGap={"spacing-32"}
          $rowGap={"spacing-20"}
        >
          <AdditionalInformationWrapper
            $flexGrow={1}
            $justifyContent={"flex-end"}
            $alignItems={"center"}
          >
            <OakLink
              iconName={"chevron-right"}
              variant="secondary"
              isTrailingIcon={true}
              onClick={onNavigate}
              href={descriptorUrl}
              aria-label={`Additional information for ${stemToLabel(descriptor.name, mathHtml)}`}
            >
              Additional information
            </OakLink>
          </AdditionalInformationWrapper>
        </DescriptorFooter>
      )}
    </OakFlex>
  );
}
