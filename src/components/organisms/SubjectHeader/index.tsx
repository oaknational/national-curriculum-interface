"use client";
import {
  OakBox,
  OakFlex,
  OakHeading,
  OakMaxWidth,
} from "@oaknational/oak-components";
import { type ReactNode, type RefObject } from "react";

import useDetectSticky from "@/hooks/useDetectSticky";
import { SubSubject } from "@/schemas";

/**
 * Subject header; the title is sticky on desktop only.
 */
export default function SubjectHeader({
  subSubject,
  titleRef,
  tabs,
  tabsRef,
  tabsTop,
}: {
  subSubject: SubSubject;
  titleRef: RefObject<HTMLDivElement | null>;
  tabs?: ReactNode;
  tabsRef: RefObject<HTMLDivElement | null>;
  tabsTop: number;
}) {
  const { isSticky } = useDetectSticky(titleRef);

  return (
    <>
      <OakBox
        $display={["block", "none"]}
        $background={"bg-neutral-stronger"}
        $pt={"spacing-24"}
        $pb={"spacing-12"}
      >
        <OakMaxWidth>
          <OakBox $ph={["spacing-20", "spacing-40", "spacing-0"]}>
            <OakHeading tag="h1" $font={"heading-3"}>
              {subSubject.name}
            </OakHeading>
          </OakBox>
        </OakMaxWidth>
      </OakBox>

      <OakBox
        ref={titleRef}
        $display={["none", "block"]}
        $position="sticky"
        $top="spacing-0"
        $pt="spacing-24"
        $zIndex="fixed-header"
        $background="bg-neutral-stronger"
      >
        <OakMaxWidth>
          <OakFlex
            $alignItems="center"
            $gap="spacing-24"
            $ph={["spacing-20", "spacing-40", "spacing-0"]}
            $pb="spacing-12"
            $background={"bg-neutral-stronger"}
          >
            <OakHeading tag="h1" $font={isSticky ? "heading-4" : "heading-2"}>
              {subSubject.name}
            </OakHeading>
          </OakFlex>
        </OakMaxWidth>
      </OakBox>
      <OakBox
        $display={["none", "block"]}
        $pt={"spacing-48"}
        $background={"bg-neutral-stronger"}
      />

      {/*
       * The tabs close out the header rather than sitting below it: they pin
       * directly under the sticky title on desktop, and — because the title is
       * hidden on mobile, making `tabsTop` 0 there — to the top of the viewport
       * on mobile.
       */}
      <OakBox
        ref={tabsRef}
        $position="sticky"
        $zIndex="fixed-header"
        $background={"bg-neutral-stronger"}
        style={{ top: tabsTop }}
      >
        {tabs}
      </OakBox>
    </>
  );
}
