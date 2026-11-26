"use client";

import {
  OakBox,
  OakBreadcrumbs,
  OakFlex,
  OakHeading,
  OakLink,
  OakMaxWidth,
  OakSpan,
} from "@oaknational/oak-components";

import ContentColumn from "@/components/atoms/ContentColumn";
import { Policies } from "@/components/atoms/Policies";
import { siteTitle } from "@/config/cms";

export default function PrivacyPolicy() {
  return (
    <OakBox $background="bg-neutral">
      <OakMaxWidth>
        <OakFlex
          $flexDirection="column"
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
          $pt="spacing-24"
          $pb="spacing-12"
        >
          <OakBreadcrumbs
            breadcrumbs={[
              { text: "Home", href: "/" },
              { text: `Privacy notice: ${siteTitle} (alpha)` },
            ]}
          />
        </OakFlex>
      </OakMaxWidth>
      <OakMaxWidth $justifyContent="center" $alignItems="center">
        <ContentColumn>
          <Policies.Section id="privacy-notice">
            <OakHeading
              tag="h1"
              id="privacy-notice-heading"
              $font={["heading-4", "heading-3"]}
            >
              {`Privacy notice: ${siteTitle} (alpha)`}
            </OakHeading>
            <Policies.Paragraph>Updated 30th November 2026</Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="about-this-service">
            <Policies.Subheading id="about-this-service-heading">
              About this service
            </Policies.Subheading>
            <Policies.Paragraph>
              The digital national curriculum is an alpha service. Oak National
              Academy is supporting the Department for Education by building the
              digital structure to explore new ways of navigating the national
              curriculum online. All content within the national curriculum
              remains the responsibility of the Department. As this is an early
              prototype, some features you would expect in a finished service
              are not here yet — and we are gathering feedback to help decide
              what comes next.
            </Policies.Paragraph>
            <Policies.Paragraph>
              This notice explains what happens to your data when you use this
              alpha service. It doesn’t cover GOV.UK or any other DfE or Oak
              service.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="the-short-version">
            <Policies.Subheading id="the-short-version-heading">
              The short version
            </Policies.Subheading>
            <Policies.List
              aria-labelledby="the-short-version-heading"
              items={[
                "We don’t ask you to create an account, sign in, or give us your name or email address to use this tool.",
                "We collect anonymous and pseudonymous usage data — things like which pages you visit and which links you click — to understand how the alpha is working and where to improve it.",
                "We don’t collect anything you type, because there’s nowhere in this tool to type free text.",
                "We’ll never sell your data, and we only share it in the ways set out below.",
                "If you use the feedback link, you’ll leave this service and go to a DfE form covered by a different privacy notice.",
              ]}
            />
          </Policies.Section>
          <Policies.Section id="who-is-responsible-for-your-data">
            <Policies.Subheading id="who-is-responsible-for-your-data-heading">
              Who’s responsible for your data
            </Policies.Subheading>
            <Policies.Paragraph>
              Oak National Academy Limited is the data controller for the
              personal data described in this notice. Our Data Protection
              Officer is Jayne Taylor, and you can contact her at:
            </Policies.Paragraph>
            <Policies.Paragraph>
              Email:{" "}
              <OakLink href="mailto:dpo@thenational.academy">
                dpo@thenational.academy
              </OakLink>
            </Policies.Paragraph>
            <Policies.Paragraph>
              Address: 1 Scott Place, 2 Hardman Street, Manchester M3 3AA
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="what-we-collect-and-why">
            <Policies.Subheading id="what-we-collect-and-why-heading">
              What we collect, and why
            </Policies.Subheading>
            <Policies.Paragraph>
              This alpha doesn’t have accounts, so we don’t hold your name,
              email address or any other information that identifies you as an
              individual.
            </Policies.Paragraph>
            <Policies.Paragraph>
              What we do collect is usage data, so we can see how people are
              actually using the service and fix what isn’t working. This
              includes:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="what-we-collect-and-why-heading"
              items={[
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    The pages you visit and how you got here
                  </OakSpan>{" "}
                  — for example, the page you’re on, and whether you arrived
                  from GOV.UK, a search engine, or a direct link.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    How you move through the service
                  </OakSpan>{" "}
                  — the sequence of pages you view, and where you tend to drop
                  off or get stuck.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    What you click on
                  </OakSpan>{" "}
                  — including navigation links, tabs (like switching between “by
                  key stage” and “by strand” views), filters, and links that
                  take you to GOV.UK.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    Signs that something isn’t working well
                  </OakSpan>{" "}
                  — like “rage clicks”, where you click repeatedly on something
                  in frustration, which help us spot confusing or broken parts
                  of the service.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    How long you spend on the service
                  </OakSpan>{" "}
                  — including session length and time on individual pages.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    The subject, key stage, year group or curriculum strand
                    you’re viewing
                  </OakSpan>{" "}
                  — so we can see which parts of the curriculum people use this
                  tool for most.
                </>,
                <>
                  <OakSpan $font={["body-2-bold", "body-1-bold"]}>
                    Basic technical information
                  </OakSpan>{" "}
                  — such as your approximate location and the type of device and
                  browser you’re using, so we can make sure the service works
                  well for all.
                </>,
              ]}
            />
            <Policies.Paragraph>
              We do this using a product analytics tool called PostHog, which
              assigns your browser a random, pseudonymous ID rather than using
              anything that identifies you personally.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Our legal basis for processing this information is our legitimate
              interest. We use this information to:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="what-we-collect-and-why-heading"
              items={[
                "understand how people navigate and use the alpha, and where they encounter friction;",
                "work out which content or routes need improving;",
                "report on how the alpha is being used, including to DfE, to help decide whether and how the service continues.",
              ]}
            />
            <Policies.Paragraph>
              We don’t use this data to make any decision about you
              individually, and we don’t attempt to work out who you are from
              it.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="cookies">
            <Policies.Subheading id="cookies-heading">
              Cookies
            </Policies.Subheading>
            <Policies.Paragraph>
              This service uses cookies to support the analytics described
              above. You’ll be asked to choose whether to accept analytics
              cookies when you first visit — we only set them if you say yes.
              You can change your mind at any time.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="who-we-share-information-with">
            <Policies.Subheading id="who-we-share-information-with-heading">
              Who we share information with
            </Policies.Subheading>
            <Policies.Paragraph>
              We use PostHog to collect and store the usage data described
              above, on our behalf.
            </Policies.Paragraph>
            <Policies.Paragraph>
              We may share aggregated or anonymised insights from this data —
              for example, “40% of visitors use the by-strand view” — with DfE,
              to help evaluate the alpha and decide what happens next. We don’t
              share information that identifies an individual, because we don’t
              collect it.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Your anonymous and pseudonymous information may be shared with
              third-party service providers who host and process your
              information on our behalf in order to support our programme. These
              third parties include, but are not limited to:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="who-we-share-information-with-heading"
              items={[
                "Cloudflare (website performance, security and content delivery services, including protection against malicious activity)",
                "Google Cloud Platform (hosting and management of application databases)",
                "PostHog (product-usage insights)",
                "Vercel (hosting for our websites and applications)",
              ]}
            />
            <Policies.Paragraph>
              We won’t sell, rent or share your data for marketing purposes. We
              may share information with law enforcement or safeguarding
              agencies if we’re required to by law.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="international-transfers">
            <Policies.Subheading id="international-transfers-heading">
              International transfers
            </Policies.Subheading>
            <Policies.Paragraph>
              Where any of our suppliers store or process data outside the UK or
              the European Economic Area, we make sure appropriate legal
              safeguards are in place first.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="storage-and-retention-of-information">
            <Policies.Subheading id="storage-and-retention-of-information-heading">
              Storage and retention of information
            </Policies.Subheading>
            <Policies.Paragraph>
              We are committed to doing all we can to keep information safe and
              secure. We have systems and processes in place to prevent
              unauthorised access or disclosure of information.
            </Policies.Paragraph>
            <Policies.Paragraph>
              We plan to keep usage data for as long as this alpha is running,
              and for up to 12 months afterwards, so we have time to evaluate
              the service. We’ll delete it once it’s no longer needed.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="automated-decision-making">
            <Policies.Subheading id="automated-decision-making-heading">
              Automated decision-making
            </Policies.Subheading>
            <Policies.Paragraph>
              We don’t use this data to make any automated decisions about you,
              and we don’t carry out any profiling that would have a legal or
              similarly significant effect on you.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="your-rights">
            <Policies.Subheading id="your-rights-heading">
              Your rights
            </Policies.Subheading>
            <Policies.Paragraph>
              Because this alpha doesn’t have accounts and we don’t collect
              information that identifies you, we’re often not able to find or
              act on an individual request for a specific person’s data — we
              simply don’t know which records are yours.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Where we can identify data linked to you (for example, from a
              cookie ID on your own device), you still have rights under data
              protection law, including the right to:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="your-rights-heading"
              items={[
                "ask what data we hold and why;",
                "ask us to correct anything that’s inaccurate;",
                "ask us to delete data where there’s no good reason for us to keep it;",
                "object to how we’re using it;",
                "ask us to restrict how we use it.",
              ]}
            />
            <Policies.Paragraph>
              To ask about any of these, contact our DPO at{" "}
              <OakLink href="mailto:dpo@thenational.academy">
                dpo@thenational.academy
              </OakLink>
              .
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="complaints">
            <Policies.Subheading id="complaints-heading">
              Complaints
            </Policies.Subheading>
            <Policies.Paragraph>
              We take any complaints about our collection and use of personal
              information very seriously.
            </Policies.Paragraph>
            <Policies.Paragraph>
              If you think that our collection or use of personal information is
              unfair, misleading or inappropriate, or have any other concern
              about our data processing, please raise this with us in the first
              instance by contacting our DPO. Your concern will be investigated
              and you will be notified as to the outcome within a reasonable
              timescale. We aim to respond to you within 20 working days of
              receipt of your concern.
            </Policies.Paragraph>
            <Policies.Paragraph>
              If you remain unhappy with our decision and/or the way in which
              your complaint has been handled, you can make a complaint to the
              Information Commissioner’s Office:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="complaints-heading"
              items={[
                <>
                  Report a concern online at{" "}
                  <OakLink href="https://ico.org.uk/concerns/">
                    https://ico.org.uk/concerns/
                  </OakLink>
                </>,
                "Call 0303 123 1113 or write to: Information Commissioner’s Office, Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF.",
              ]}
            />
          </Policies.Section>
          <Policies.Section id="the-dfe-feedback-link">
            <Policies.Subheading id="the-dfe-feedback-link-heading">
              The DfE feedback link
            </Policies.Subheading>
            <Policies.Paragraph>
              The “your feedback” link in this service takes you to a form run
              by DfE, outside this service. Anything you submit there is covered
              by DfE’s own privacy notice, not this one — see{" "}
              <OakLink href="https://www.gov.uk/help/privacy-notice">
                GOV.UK’s privacy notice
              </OakLink>
              .
            </Policies.Paragraph>
            <Policies.Paragraph>
              The same applies to any link that takes you through to a page on
              GOV.UK, such as the current national curriculum, the RSHE
              guidance, or the Department for Education’s own pages.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="changes-to-this-notice">
            <Policies.Subheading id="changes-to-this-notice-heading">
              Changes to this notice
            </Policies.Subheading>
            <Policies.Paragraph>
              As this is an alpha, this service — and this notice — may change
              as we learn more and add new features. We’ll update this page when
              that happens.
            </Policies.Paragraph>
          </Policies.Section>
          <Policies.Section id="related-notices">
            <Policies.Subheading id="related-notices-heading">
              Related notices
            </Policies.Subheading>
            <Policies.List
              aria-labelledby="related-notices-heading"
              items={[
                <>
                  <OakLink href="https://www.thenational.academy/legal/privacy-policy">
                    Oak National Academy’s main privacy policy
                  </OakLink>{" "}
                  — for our other services, such as thenational.academy and our
                  AI tools.,
                </>,
                <>
                  <OakLink href="https://www.gov.uk/help/privacy-notice">
                    GOV.UK’s privacy notice
                  </OakLink>{" "}
                  — for the DfE feedback form and any GOV.UK pages you link to
                  from here.
                </>,
              ]}
            />
          </Policies.Section>
        </ContentColumn>
      </OakMaxWidth>
    </OakBox>
  );
}
