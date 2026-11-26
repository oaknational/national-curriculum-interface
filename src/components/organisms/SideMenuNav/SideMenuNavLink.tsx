import {
  OakBox,
  OakLink,
  OakSideMenuNavLink,
  OakUiRoleToken,
  parseColor,
} from "@oaknational/oak-components";
import styled from "styled-components";
import { useState } from "react";

import { SideMenuItem } from "@/components/templates/SideNavLayout";
import { track } from "@/analytics/track";

export type SideMenuNavLinkProps = SideMenuItem & {
  selected?: string;
};

// `useScrollHash` makes every scrolled-past section `:visited`, so colour by click instead.
const MobileLink = styled(OakLink)<{ $linkColor: OakUiRoleToken }>`
  &,
  &:visited:where(:not(:active)) {
    color: ${(props) => parseColor(props.$linkColor)};
  }
`;

/**
 * SideMenuNavLink displays a responsive link for use in SideMenuNav or SideMenuNavForStrands.
 */
export function SideMenuNavLink({
  text,
  href,
  id,
  selected,
}: SideMenuNavLinkProps) {
  const [isClicked, setIsClicked] = useState(false);
  const mobileLinkColor: OakUiRoleToken = isClicked
    ? "text-link-visited"
    : "text-link-active";

  const onNavigate = () => {
    setIsClicked(true);
    track("navigation_selected", {
      link_text: text,
      link_url: href,
      navigation_area: "side_nav",
    });
  };

  return (
    <>
      <OakSideMenuNavLink
        $display={["none", "block"]}
        item={{
          heading: text,
          href: href,
        }}
        isSelected={id === selected}
        hoverBorderColor={"bg-neutral-stronger"}
        selectedBackground={"bg-neutral"}
        selectedHeadingFont={"heading-7"}
        $pv={"spacing-8"}
        aria-current={id === selected ? true : undefined}
        onClick={onNavigate}
      />
      <OakBox
        $display={["block", "none"]}
        $pa={"spacing-4"}
        $font={"heading-light-7"}
      >
        <MobileLink
          href={href}
          $linkColor={mobileLinkColor}
          aria-current={id === selected ? true : undefined}
          onClick={onNavigate}
        >
          {text}
        </MobileLink>
      </OakBox>
    </>
  );
}
