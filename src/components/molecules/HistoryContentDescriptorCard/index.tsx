"use client";
import {
  OakFlex,
  OakInlineBanner,
  OakLink,
  OakP,
  OakTagFunctional,
} from "@oaknational/oak-components";
import { useContext } from "react";

import { ModalContext } from "@/components/molecules/Modal";
import ContentDescriptorCard from "@/components/molecules/ContentDescriptorCard";
import { ContentDescriptor, SubContentDescriptor } from "@/schemas";
import { ConnectorList } from "@/components/atoms/ConnectorList";
import { nonStatutoryText, statementLabel } from "@/utils/descriptor";
import { stemToLabel } from "@/utils/portableText";
import { useMathHtml } from "@/context/MathHtml";
import { HISTORY_CONTENT_GUIDANCE } from "@/utils/curriculum-guidance";

type HistoryContentDescriptorCardProps = {
  baseUrl: string;
  subjectSlug: string;
  /** The id of the substrand card it sits in: the hash of the modal's URL. */
  subStrandId: string;
  contentDescriptor: ContentDescriptor;
  subContentDescriptors: SubContentDescriptor[];
};

/** A choice-set content descriptor: its sub-content descriptors are a
 * non-statutory menu of content to select from. */
export default function HistoryContentDescriptorCard({
  baseUrl,
  subjectSlug,
  subStrandId,
  contentDescriptor,
  subContentDescriptors,
}: HistoryContentDescriptorCardProps) {
  const { openDescriptor } = useContext(ModalContext);
  const mathHtml = useMathHtml();

  const onNavigate = (e: React.MouseEvent) => {
    e.preventDefault();
    openDescriptor({
      slug: contentDescriptor.slug,
      name: statementLabel(contentDescriptor, mathHtml),
      cdType: "content-descriptor",
      subjectSlug,
      url: `${baseUrl}/content-descriptor/${contentDescriptor.slug}#${subStrandId}`,
    });
  };

  return (
    <OakFlex
      $flexDirection={"column"}
      $background="bg-primary"
      $gap={["spacing-32"]}
      $pa={["spacing-16", "spacing-32"]}
    >
      <OakFlex $flexDirection={"column"} $gap={["spacing-20", "spacing-12"]}>
        <OakP $font={["body-2", "body-1"]}>{contentDescriptor.name}</OakP>
        {(nonStatutoryText(contentDescriptor.supporting_guidance) ||
          nonStatutoryText(contentDescriptor.examples)) && (
          <OakFlex $justifyContent={"flex-end"}>
            <OakLink
              iconName={"chevron-right"}
              variant="secondary"
              isTrailingIcon={true}
              onClick={onNavigate}
              href={`${baseUrl}/content-descriptor/${contentDescriptor.slug}`}
              aria-label={`Additional information for ${stemToLabel(contentDescriptor.name, mathHtml)}`}
            >
              Additional information
            </OakLink>
          </OakFlex>
        )}
      </OakFlex>
      {subContentDescriptors.length > 0 && (
        <OakInlineBanner
          isOpen
          type="info"
          message={HISTORY_CONTENT_GUIDANCE}
        />
      )}
      {subContentDescriptors.length > 0 && (
        <OakFlex $flexDirection={"column"} $gap={"spacing-8"}>
          <OakFlex>
            <OakTagFunctional $background="bg-neutral" label="Non-statutory" />
          </OakFlex>
          <ConnectorList>
            {subContentDescriptors.map((scd, index) => (
              <OakFlex as="li" key={scd._id}>
                <ContentDescriptorCard
                  baseUrl={baseUrl}
                  subjectSlug={subjectSlug}
                  pathSegment="sub-content-descriptor"
                  descriptor={scd}
                  subStrandId={subStrandId}
                  background="bg-neutral"
                  showBorderBottom={index !== subContentDescriptors.length - 1}
                />
              </OakFlex>
            ))}
          </ConnectorList>
        </OakFlex>
      )}
    </OakFlex>
  );
}
