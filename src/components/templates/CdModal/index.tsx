"use client";
import { OakBox, OakFlex } from "@oaknational/oak-components";
import styled from "styled-components";

import DescriptorModalHeader from "../../molecules/DescriptorModalHeader";
import DescriptorModalNotFound from "../../molecules/DescriptorModalNotFound";

import NonStatutoryBlock from "@/components/molecules/NonStatutoryBlock";
import { ContentDescriptor, Strand, SubStrand, SubSubject } from "@/schemas";
import { resolveYearOrKsLabel } from "@/utils/format";
import { isHigherDescriptor, statementOf } from "@/utils/descriptor";
import { focusVisibleStyles } from "@/components/atoms/SubjectTab";

type CdModalProps = {
  contentDescriptor?: ContentDescriptor;
  subSubject?: SubSubject;
  strand?: Strand;
  subStrand?: SubStrand;
  ksOrYearSlug?: string;
};

const ModalContent = styled(OakBox)`
  ${focusVisibleStyles}
`;

export default function CdModal({
  contentDescriptor,
  subSubject,
  strand,
  subStrand,
  ksOrYearSlug,
}: CdModalProps) {
  if (!contentDescriptor) {
    return <DescriptorModalNotFound />;
  }

  const { supporting_guidance: cdSupportingGuidance, examples: cdExamples } =
    contentDescriptor;
  const cdName = statementOf(contentDescriptor);
  const yearOrKsLabel = resolveYearOrKsLabel(ksOrYearSlug, contentDescriptor);

  return (
    <ModalContent
      $background={"bg-neutral"}
      $borderRadius={"border-radius-m"}
      $pa={["spacing-16", "spacing-32"]}
      $mh={["spacing-24", "spacing-64"]}
      $mv={["spacing-8", "spacing-40"]}
      data-testid="modal-main-content"
      tabIndex={0}
      role="region"
      aria-label="Statement and guidance"
    >
      <OakFlex $flexDirection="column">
        <OakFlex $mb={"spacing-32"}>
          <DescriptorModalHeader
            contentDescriptorName={cdName}
            subSubjectName={subSubject?.name}
            activeTabLabel={yearOrKsLabel}
            strandName={strand?.name}
            subStrandName={
              subStrand?.duplicatesStrand ? undefined : subStrand?.name
            }
            isHigherDescriptor={isHigherDescriptor(contentDescriptor)}
          />
        </OakFlex>
        <OakFlex $flexDirection="column" $gap={"spacing-16"}>
          <NonStatutoryBlock
            title="Non-statutory guidance"
            value={cdSupportingGuidance}
          />
          <NonStatutoryBlock
            title="Non-statutory examples"
            value={cdExamples}
          />
        </OakFlex>
      </OakFlex>
    </ModalContent>
  );
}
