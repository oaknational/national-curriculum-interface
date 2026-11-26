import { OakFlex, OakLink } from "@oaknational/oak-components";

const footerLinks = [
  { href: "/terms-and-conditions", text: "Terms and conditions" },
  { href: "/privacy-policy", text: "Privacy" },
  { href: "/cookie-policy", text: "Cookies" },
  { href: "/accessibility", text: "Accessibility" },
];

export default function FooterNavigation() {
  return (
    <OakFlex $flexDirection={"row"} $gap={"spacing-20"} $flexWrap="wrap">
      {footerLinks.map((link) => (
        <OakLink $font={"body-1"} href={link.href} key={link.href}>
          {link.text}
        </OakLink>
      ))}
    </OakFlex>
  );
}
