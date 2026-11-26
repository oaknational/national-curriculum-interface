import {
  OakFlex,
  OakLI,
  OakSpan,
  OakUL,
  OakBox,
} from "@oaknational/oak-components";
import { useId } from "react";

import { SideMenuNavLink } from "./SideMenuNavLink";

import { SideMenuItem } from "@/components/templates/SideNavLayout";

const STRANDS_TITLE = "Strands";

export type SideMenuNavForStrandsProps = {
  menus: {
    title: SideMenuItem;
    menuItems: SideMenuItem[];
  }[];
  selected: string;
};

/**
 * SideMenuNavForStrands is a variation of SideMenuNav for use with Strands
 * to display clickable items for each menu heading.
 */
export function SideMenuNavForStrands({
  selected,
  menus,
}: SideMenuNavForStrandsProps) {
  const headingId = useId();
  return (
    <OakFlex
      $flexDirection={"column"}
      $gap={["spacing-16"]}
      $width={["100%", "spacing-240"]}
    >
      <OakSpan id={headingId} $font={"heading-light-7"} $color={"text-subdued"}>
        {STRANDS_TITLE}
      </OakSpan>
      <OakBox
        as="nav"
        aria-labelledby={headingId}
        data-testid="side-menu-nav-for-strands"
      >
        <OakUL
          $reset
          $display="flex"
          $gap={["spacing-24", "spacing-16"]}
          $flexDirection="column"
        >
          {menus.map(({ title, menuItems }) => (
            <OakLI
              key={title.id}
              $display="flex"
              $flexDirection="column"
              $gap={["spacing-12", "spacing-8"]}
            >
              <SideMenuNavLink
                text={title.text}
                href={title.href}
                id={title.id}
                selected={selected}
              />
              <OakUL
                $reset
                $display="flex"
                $flexDirection="column"
                $gap={["spacing-12", "spacing-8"]}
              >
                {menuItems.map(({ text, href, id }) => {
                  return (
                    <OakLI key={id} $pl="spacing-16">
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
            </OakLI>
          ))}
        </OakUL>
      </OakBox>
    </OakFlex>
  );
}
