"use client";
import {
  OakFlex,
  OakFocusIndicator,
  OakIcon,
  OakP,
} from "@oaknational/oak-components";
import Link from "next/link";
import styled from "styled-components";

import { SubSubject } from "@/schemas";
import { track } from "@/analytics/track";
import { buildSubjectOverviewUrl } from "@/utils/url";

const HoverableCard = styled(OakFlex)`
  &:hover {
    box-shadow: 2px 2px 0 0 #ffe555;
  }
`;

export default function SubjectCard({
  subsubject,
}: {
  subsubject: SubSubject;
}) {
  const href = buildSubjectOverviewUrl(subsubject.slug);

  return (
    <OakFocusIndicator $width={"100%"} $borderRadius={"border-radius-m2"}>
      <Link
        href={href}
        style={{ display: "block", width: "100%" }}
        title={`${subsubject.name} — view subject`}
        onClick={() =>
          track("navigation_selected", {
            destination_sub_subject: subsubject.slug,
            link_text: subsubject.name,
            link_url: href,
            navigation_area: "subject_card",
          })
        }
      >
        <HoverableCard
          $pa={"spacing-16"}
          $background={"bg-neutral"}
          $alignItems={"center"}
          $width={"100%"}
          $minHeight={"spacing-64"}
          $height={"min-content"}
          $justifyContent={"space-between"}
          $borderRadius={"border-radius-m2"}
        >
          <OakP $font={"heading-6"}>{subsubject.name}</OakP>
          <OakIcon
            $ml={"spacing-16"}
            $height={"spacing-32"}
            $width={"spacing-32"}
            iconName="arrow-right"
          />
        </HoverableCard>
      </Link>
    </OakFocusIndicator>
  );
}
