"use client";

import {
  OakBox,
  OakBreadcrumbs,
  OakFlex,
  OakHeading,
  OakLink,
  OakMaxWidth,
  OakSpan,
  useCookieConsent,
} from "@oaknational/oak-components";
import Link from "next/link";

import ContentColumn from "@/components/atoms/ContentColumn";
import { Policies } from "@/components/atoms/Policies";

export default function CookiePolicy() {
  const { openSettings } = useCookieConsent();
  return (
    <OakBox $background="bg-neutral">
      <OakMaxWidth>
        <OakFlex
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
          $pt="spacing-24"
          $pb="spacing-12"
        >
          <OakBreadcrumbs
            breadcrumbs={[{ text: "Home", href: "/" }, { text: "Cookies" }]}
          />
        </OakFlex>
      </OakMaxWidth>
      <OakMaxWidth $justifyContent="center" $alignItems="center">
        <ContentColumn>
          <Policies.Section id="cookie-policy">
            <OakHeading
              tag="h1"
              id="cookie-policy-heading"
              $font={["heading-4", "heading-3"]}
            >
              Cookies policy
            </OakHeading>
            <Policies.Paragraph>Updated 30th November 2026</Policies.Paragraph>
            <Policies.Paragraph>
              This page explains the cookies used on the digital national
              curriculum alpha, built by Oak National Academy in partnership
              with the Department for Education. All content within the national
              curriculum remains the responsibility of the Department.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Read it alongside our{" "}
              <OakLink element={Link} href={"/privacy-policy"}>
                privacy notice
              </OakLink>
              , which explains what data we collect and why.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="what-cookies-are">
            <Policies.Subheading id="what-cookies-are-heading">
              What cookies are
            </Policies.Subheading>
            <Policies.Paragraph>
              Cookies are small files stored on your device when you visit a
              website. Some are essential for the site to work; others help us
              understand how the site’s being used, so we can improve it.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="how-we-use-cookies">
            <Policies.Subheading id="how-we-use-cookies-heading">
              How we use cookies here
            </Policies.Subheading>
            <Policies.Paragraph>
              We keep cookie use to a minimum on this alpha. We use:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="how-we-use-cookies-heading"
              items={[
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    Strictly necessary cookies
                  </OakSpan>{" "}
                  - always on, because the service can’t run securely without
                  them. These don’t need your consent.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    Analytics cookies
                  </OakSpan>{" "}
                  -- help us understand how people use the alpha, so we can
                  improve it. These only load if you say yes to them in our
                  cookie banner.
                </>,
              ]}
            />
            <Policies.Paragraph>
              We don’t use cookies for advertising, and we don’t sell any
              information collected through cookies.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="strictly-necessary-cookies">
            <Policies.Subheading id="strictly-necessary-cookies-heading">
              Strictly necessary cookies
            </Policies.Subheading>
            <Policies.Paragraph>
              These support the security and basic operation of the site. You
              can’t opt out of these through our cookie banner, though you can
              block them in your browser settings — see{" "}
              <OakLink element={Link} href="#managing-cookies">
                Managing cookies
              </OakLink>{" "}
              below.
            </Policies.Paragraph>
            <Policies.Subheading tag="h3" id="tool-cloudflare">
              Tool: Cloudflare
            </Policies.Subheading>
            <Policies.Paragraph bold>What it&apos;s for</Policies.Paragraph>
            <Policies.Paragraph>
              Protects the site from malicious traffic (for example, bots) and
              helps pages load quickly and reliably.
            </Policies.Paragraph>
            <Policies.Paragraph bold>Typical cookies</Policies.Paragraph>
            <Policies.Paragraph>
              Cookies such as __cf_bm and cf_clearance
            </Policies.Paragraph>
            <Policies.Paragraph bold>Expiry</Policies.Paragraph>
            <Policies.Paragraph>
              Short-lived, typically under 24 hours
            </Policies.Paragraph>
            <Policies.Subheading tag="h3" id="tool-cookie-consent">
              Tool: Cookie consent
            </Policies.Subheading>
            <Policies.Paragraph bold>What it&apos;s for</Policies.Paragraph>
            <Policies.Paragraph>
              Remembers whether you accepted or rejected analytics cookies, so
              we don&apos;t ask you again on every visit and only load analytics
              if you said yes.
            </Policies.Paragraph>
            <Policies.Paragraph bold>Typical cookies</Policies.Paragraph>
            <Policies.Paragraph>nc_cookie_consent</Policies.Paragraph>
            <Policies.Paragraph bold>Expiry</Policies.Paragraph>
            <Policies.Paragraph>1 year</Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="analytics-cookies">
            <Policies.Subheading id="analytics-cookies-heading">
              Analytics cookies (only with your consent)
            </Policies.Subheading>
            <Policies.Paragraph>
              These help us see how the alpha is being used — which pages people
              visit, what they click, and where they get stuck — so we can
              improve it. They’re described in more detail in our{" "}
              <OakLink element={Link} href={"/privacy-policy"}>
                privacy notice
              </OakLink>
              . They only load once you’ve accepted analytics cookies in the
              banner, and you can{" "}
              <OakLink element="button" onClick={openSettings}>
                withdraw consent at any time.
              </OakLink>
            </Policies.Paragraph>
            <Policies.Subheading tag="h3" id="tool-posthog">
              Tool: PostHog
            </Policies.Subheading>
            <Policies.Paragraph bold>What it&apos;s for</Policies.Paragraph>
            <Policies.Paragraph>
              Product-usage analytics — page views, navigation, clicks, session
              duration, and similar. Uses a random ID, not your name or email.
            </Policies.Paragraph>
            <Policies.Paragraph bold>Typical cookies</Policies.Paragraph>
            <Policies.Paragraph>
              A PostHog identity cookie (for example ph_[project_id]_posthog).
              PostHog also keeps the same information, and a record of your
              analytics choice, in your browser&apos;s local storage. The
              identity cookie and its stored data are removed if you withdraw
              consent.
            </Policies.Paragraph>
            <Policies.Paragraph bold>Expiry</Policies.Paragraph>
            <Policies.Paragraph>Typically up to 1 year</Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="managing-cookies">
            <Policies.Subheading id="managing-cookies-heading">
              Managing cookies
            </Policies.Subheading>
            <Policies.Paragraph>
              You can change your analytics cookie choice at any time via{" "}
              <OakLink element="button" onClick={openSettings}>
                cookie settings
              </OakLink>
              . You can also block or delete cookies through your browser
              settings, though this may affect how some parts of the site work.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="changes-to-this-policy">
            <Policies.Subheading id="changes-to-this-policy-heading">
              Changes to this policy
            </Policies.Subheading>
            <Policies.Paragraph>
              As this is an alpha, the tools behind it may change as we build
              and test new features. We’ll update this page when that happens.
            </Policies.Paragraph>
          </Policies.Section>
        </ContentColumn>
      </OakMaxWidth>
    </OakBox>
  );
}
