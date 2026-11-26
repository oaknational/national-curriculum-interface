"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import styled from "styled-components";

import DescriptorModalHeader from "../../molecules/DescriptorModalHeader";
import DescriptorModalNotFound from "../../molecules/DescriptorModalNotFound";

import { HIGHER_TAG_LABEL } from "@/config/constants";
import ModalTagStrip from "@/components/molecules/ModalTagStrip";
import NonStatutoryBlock from "@/components/molecules/NonStatutoryBlock";
import PortableTextStem from "@/components/atoms/PortableTextStem";
import { isHigherDescriptor, statementOf } from "@/utils/descriptor";
import { ConnectorList } from "@/components/atoms/ConnectorList";
import { ContentDescriptor, Strand, SubStrand, SubSubject } from "@/schemas";
import { SubContentDescriptor } from "@/schemas/SubContentDescriptor";
import { resolveYearOrKsLabel } from "@/utils/format";
import { focusVisibleStyles } from "@/components/atoms/SubjectTab";

type SubCdModalProps = {
  subContentDescriptor?: SubContentDescriptor;
  contentDescriptor?: ContentDescriptor;
  subSubject?: SubSubject;
  strand?: Strand;
  subStrand?: SubStrand;
  ksOrYearSlug?: string;
};

const ModalContent = styled(OakBox)`
  ${focusVisibleStyles}
`;

export default function SubCdModal({
  subContentDescriptor,
  contentDescriptor,
  subSubject,
  strand,
  subStrand,
  ksOrYearSlug,
}: SubCdModalProps) {
  if (!subContentDescriptor || !contentDescriptor) {
    return <DescriptorModalNotFound />;
  }

  const cdName = statementOf(contentDescriptor);
  const yearOrKsLabel = resolveYearOrKsLabel(ksOrYearSlug, contentDescriptor);
  const { supporting_guidance: scdGuidance, examples: scdExamples } =
    subContentDescriptor;
  const scdName = statementOf(subContentDescriptor);

  return (
    <ModalContent
      $ph={["spacing-16", "spacing-64"]}
      $pb={"spacing-56"}
      $mv={["spacing-8", "spacing-40"]}
      data-testid="modal-main-content"
      tabIndex={0}
      role="region"
      aria-label="Statement and guidance"
    >
      <OakFlex
        $background={"bg-neutral"}
        $flexGrow={1}
        $pa={["spacing-16", "spacing-32"]}
        $flexDirection={"column"}
        $gap={["spacing-20", "spacing-12", "spacing-20"]}
        $bb={"border-solid-m"}
        $borderColor={"border-neutral-lighter"}
      >
        <DescriptorModalHeader
          contentDescriptorName={cdName}
          subSubjectName={subSubject?.name}
          activeTabLabel={yearOrKsLabel}
          strandName={strand?.name}
          subStrandName={
            subStrand?.duplicatesStrand ? undefined : subStrand?.name
          }
        />
      </OakFlex>
      <ConnectorList>
        <OakFlex as="li">
          <OakFlex $background={"bg-neutral"} $flexGrow={1}>
            <OakFlex
              $pa={["spacing-16", "spacing-32"]}
              $flexDirection={"column"}
              $gap={"spacing-20"}
              $width={"100%"}
            >
              {isHigherDescriptor(subContentDescriptor) && (
                <ModalTagStrip tags={[HIGHER_TAG_LABEL]} />
              )}
              <PortableTextStem
                $font={["body-2", "body-1"]}
                text={scdName}
                withGlossary
              />
              <NonStatutoryBlock
                title="Non-statutory guidance"
                value={scdGuidance}
              />
              <NonStatutoryBlock
                title="Non-statutory examples"
                value={scdExamples}
              />
            </OakFlex>
          </OakFlex>
        </OakFlex>
      </ConnectorList>
    </ModalContent>
  );
}
