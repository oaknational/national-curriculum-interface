"use client";
import { OakFlex, OakP } from "@oaknational/oak-components";
import styled from "styled-components";
import { useContext } from "react";

import { DescriptorList } from "./DescriptorList";
import { descriptorSections } from "./sections";
import { SubStrandHeader } from "./SubStrandHeader";

import HistoryContentDescriptorCard from "@/components/molecules/HistoryContentDescriptorCard";
import PhonicsTable from "@/components/molecules/PhonicsTable";
import { ContentDescriptor, SubContentDescriptor } from "@/schemas";
import { StackedHeaderOffsetContext } from "@/context/StackedHeaderOffset";
import {
  groupDescriptors,
  type DescriptorTree,
  type SubStrandWithDeliverySubjects,
} from "@/utils/data";
import { isPhoneme } from "@/utils/phoneme";
import { withEllipsis } from "@/utils/statement";

// On mobile the page (SideNavLayout) pads its content by 20px. Oak has no
// negative spacing, so cancelling it needs CSS.
const MOBILE_GUTTER_PX = 20;

// On mobile a phonics card cancels the page's side padding, so it spans the
// full screen width and its table can scroll from edge to edge.
const FullWidthOnMobile = styled(OakFlex)`
  margin-left: -${MOBILE_GUTTER_PX}px;
  margin-right: -${MOBILE_GUTTER_PX}px;

  @media (min-width: 750px) {
    margin-left: 0;
    margin-right: 0;
  }
`;

export type SubStrandCardProps = {
  baseUrl: string;
  subjectSlug: string;
  subStrand: SubStrandWithDeliverySubjects;
  sectionId: string;
  contentDescriptors: ContentDescriptor[];
  subContentDescriptors: SubContentDescriptor[];
};

export function SubStrandCard({
  baseUrl,
  subjectSlug,
  sectionId,
  subStrand,
  contentDescriptors,
  subContentDescriptors,
}: SubStrandCardProps) {
  const stackedHeaderOffset = useContext(StackedHeaderOffsetContext);
  const descriptorTree = groupDescriptors(
    subStrand,
    contentDescriptors,
    subContentDescriptors,
  );
  const descriptors = descriptorTree.map((node) => node.contentDescriptor);
  const subStrandId = `${sectionId}-${subStrand.slug}`;
  const isPhonics = descriptors.some(isPhoneme);
  const Card = isPhonics ? FullWidthOnMobile : OakFlex;

  return (
    <Card
      id={subStrandId}
      $flexDirection={"column"}
      $background={"bg-neutral"}
      $pa={["spacing-20", "spacing-32"]}
      $borderRadius={
        isPhonics
          ? ["border-radius-square", "border-radius-s"]
          : "border-radius-s"
      }
      style={{ scrollMarginTop: stackedHeaderOffset + 16 }}
    >
      {/* A sub-strand that repeats its strand's heading would say it twice. */}
      {!subStrand.duplicatesStrand && <SubStrandHeader subStrand={subStrand} />}
      <OakFlex $gap={["spacing-12", "spacing-16"]} $flexDirection={"column"}>
        {subStrand.statement && (
          <OakP
            $font={["heading-7", "heading-6"]}
            data-testid="sub-strand-statement"
          >
            {withEllipsis(subStrand.statement, descriptors)}
          </OakP>
        )}
        {isPhonics ? (
          <PhonicsTable
            label={subStrand.name}
            contentDescriptors={descriptors}
          />
        ) : (
          <DescriptorSections
            descriptorTree={descriptorTree}
            baseUrl={baseUrl}
            subjectSlug={subjectSlug}
            subStrandId={subStrandId}
          />
        )}
      </OakFlex>
    </Card>
  );
}

/** Choice sets as their own cards; everything between them as a list. */
function DescriptorSections({
  descriptorTree,
  ...linkProps
}: {
  descriptorTree: DescriptorTree;
  baseUrl: string;
  subjectSlug: string;
  subStrandId: string;
}) {
  return descriptorSections(descriptorTree).map((section) =>
    section.kind === "choice-set" ? (
      <HistoryContentDescriptorCard
        key={section.node.contentDescriptor.slug}
        {...linkProps}
        contentDescriptor={section.node.contentDescriptor}
        subContentDescriptors={section.node.subContentDescriptors}
      />
    ) : (
      <DescriptorList
        key={section.nodes[0]!.contentDescriptor.slug}
        {...linkProps}
        nodes={section.nodes}
      />
    ),
  );
}
