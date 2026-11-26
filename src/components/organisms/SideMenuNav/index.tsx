import {
  OakBox,
  OakFlex,
  OakLI,
  OakSpan,
  OakUL,
} from "@oaknational/oak-components";
import { useId } from "react";

import { SideMenuNavLink } from "./SideMenuNavLink";

import { SideMenuItem } from "@/components/templates/SideNavLayout";

export type SideMenuNavProps = {
  title: string;
  menuItems: SideMenuItem[];
  selected?: string;
};

/**
 * SideMenuNav displays a list of menus, each with a non-clickable heading.
 */
export function SideMenuNav({ title, menuItems, selected }: SideMenuNavProps) {
  const headingId = useId();

  return (
    <OakFlex
      $flexDirection={"column"}
      $gap={"spacing-16"}
      $width={["100%", "spacing-240"]}
    >
      <OakSpan id={headingId} $font={"heading-light-7"} $color={"text-subdued"}>
        {title}
      </OakSpan>
      <OakBox as="nav" aria-labelledby={headingId} data-testid="side-menu-nav">
        <OakUL
          $reset
          $display="flex"
          $gap={["spacing-12", "spacing-16"]}
          $flexDirection="column"
        >
          {menuItems.map(({ text, href, id }) => {
            return (
              <OakLI key={id}>
                <SideMenuNavLink
                  text={text}
                  href={href}
                  id={id}
                  selected={selected}
                />
              </OakLI>
            );
          })}
        </OakUL>
      </OakBox>
    </OakFlex>
  );
}
