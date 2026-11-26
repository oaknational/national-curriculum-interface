"use client";

import {
  OakBox,
  OakFlex,
  OakIcon,
  OakLink,
  OakP,
} from "@oaknational/oak-components";

import type { ViewBySwitcherProps } from "./props";

import { track } from "@/analytics/track";

export default function ViewBySwitcher({
  icon,
  href,
  linkText,
  description,
  toViewMode,
}: Readonly<ViewBySwitcherProps>) {
  const onClick = () => {
    track("view_mode_selected", {
      to_view_mode: toViewMode,
      link_text: linkText,
    });
  };

  return (
    <OakFlex
      $width={["spacing-360", "spacing-240"]}
      $maxWidth="100%"
      $alignItems="flex-start"
      $gap="spacing-16"
      data-testid="view-by-switcher"
    >
      <OakFlex
        $pa="spacing-16"
        $background={"bg-decorative3-subdued"}
        $alignItems="center"
        $justifyContent="center"
        $flexShrink={0}
      >
        <OakIcon iconName={icon} $colorFilter="icon-link-active" />
      </OakFlex>
      <OakFlex $flexDirection="column">
        <OakBox $width={["100%", "spacing-160"]}>
          <OakLink
            href={href}
            variant="primary"
            $font="heading-7"
            onClick={onClick}
          >
            {linkText}
          </OakLink>
          <OakP $mt="spacing-8" $font="heading-light-7">
            {description}
          </OakP>
        </OakBox>
      </OakFlex>
    </OakFlex>
  );
}
