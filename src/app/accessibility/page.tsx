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

const LAST_UPDATED = "30th November 2026";

const Bold = ({ children }: { children: React.ReactNode }) => (
  <OakSpan $font={["body-2-bold", "body-1-bold"]}>{children}</OakSpan>
);

const languageIdentificationIssue = (
  <>
    <Bold>Language identification:</Bold> foreign-language text in the Languages
    curriculum is not marked up with the correct language. This can cause screen
    readers to pronounce words incorrectly.
  </>
);

export default function AccessibilityPage() {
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
              { text: "Accessibility statement" },
            ]}
          />
        </OakFlex>
      </OakMaxWidth>
      <OakMaxWidth $justifyContent="center" $alignItems="center">
        <ContentColumn>
          <Policies.Section id="accessibility-statement">
            <OakHeading
              tag="h1"
              id="accessibility-statement-heading"
              $font={["heading-4", "heading-3"]}
            >
              Accessibility statement
            </OakHeading>
            <Policies.Paragraph>Updated {LAST_UPDATED}</Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="introduction">
            <Policies.Subheading id="introduction-heading">
              Introduction
            </Policies.Subheading>
            <Policies.Paragraph>
              This accessibility statement applies to the website at the address
              below, which is owned by the Department for Education and operated
              by Oak National Academy Limited (“Oak”):
            </Policies.Paragraph>
            <Policies.List
              items={[
                <OakLink key="site" href="https://www.nationalcurriculum.uk">
                  www.nationalcurriculum.uk
                </OakLink>,
              ]}
            />
            <Policies.Paragraph>
              We want as many people as possible to be able to use this website.
              For example, that means you should be able to:
            </Policies.Paragraph>
            <Policies.List
              items={[
                "change colours, contrast levels and fonts;",
                "zoom in up to 400% without the text spilling off the screen;",
                "navigate most of the website using just a keyboard;",
                "navigate most of the website using speech recognition software;",
                "listen to most of the website using a screen reader (including the most recent versions of JAWS, NVDA and VoiceOver).",
              ]}
            />
            <Policies.Paragraph>
              There are many options for you to customise your web browser and
              device to help you navigate this (and other) websites more easily.{" "}
              <OakLink href="https://mcmw.abilitynet.org.uk/">
                AbilityNet
              </OakLink>{" "}
              has helpful advice on making your device easier to use if you have
              a disability.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="how-accessible">
            <Policies.Subheading id="how-accessible-heading">
              How accessible this website is
            </Policies.Subheading>
            <Policies.Paragraph>
              We know some parts of this website are not fully accessible:
            </Policies.Paragraph>
            <Policies.List items={[languageIdentificationIssue]} />
          </Policies.Section>

          <Policies.Section id="feedback">
            <Policies.Subheading id="feedback-heading">
              Feedback and contact information
            </Policies.Subheading>
            <Policies.Paragraph>
              We welcome your feedback and your understanding, particularly if
              you are experiencing a frustrating problem with accessing parts of
              our website. We are keen to offer a service that supports as wide
              a set of needs as possible.
            </Policies.Paragraph>
            <Policies.Paragraph>
              If you need information on this website in a different format,
              like accessible PDF:
            </Policies.Paragraph>
            <Policies.List
              items={[
                <>
                  email{" "}
                  <OakLink href="mailto:help@thenational.academy">
                    help@thenational.academy
                  </OakLink>
                  , or;
                </>,
                <>
                  visit{" "}
                  <OakLink href="https://assets.publishing.service.gov.uk/media/6b09c2fedd1c746a6c9dc0ae/National_curriculum_in_England_-_framework_for_key_stages_1_to_4.pdf">
                    the Department for Education website
                  </OakLink>
                  .
                </>,
              ]}
            />
            <Policies.Paragraph>
              Please also contact us if you find any problems which are not
              listed on this page or think we are not meeting accessibility
              requirements.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="enforcement-procedure">
            <Policies.Subheading tag="h3" id="enforcement-procedure-heading">
              Enforcement procedure
            </Policies.Subheading>
            <Policies.Paragraph>
              We will endeavour to respond to your feedback, including any
              complaints, you provide to us, using the contact information
              above, within 15 working days of receipt. It may not be possible
              to fully respond to you, at that stage, if further investigations
              are required. If this is the case, we will let you know and tell
              you what we are doing to deal with the issue(s) you have raised
              and when you can expect a full reply.
            </Policies.Paragraph>
            <Policies.Paragraph>
              When we respond to you, we will inform you how we investigated the
              issues raised by you. We will always acknowledge where we can
              improve; equally, if we do not agree with you, we will let you
              know why.
            </Policies.Paragraph>
            <Policies.Paragraph>
              The Equality and Human Rights Commission (EHRC) is responsible for
              enforcing the accessibility regulations. If you’re not happy with
              how we respond to your complaint,{" "}
              <OakLink href="https://www.equalityadvisoryservice.com/">
                contact the Equality Advisory and Support Service (EASS)
              </OakLink>
              .
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="technical-information">
            <Policies.Subheading id="technical-information-heading">
              Technical information about this website’s accessibility
            </Policies.Subheading>
            <Policies.Paragraph>
              Oak is committed to making this website accessible, in accordance
              with the Public Sector Bodies (Websites and Mobile Applications)
              (No. 2) Accessibility Regulations 2018.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="compliance-status">
            <Policies.Subheading tag="h3" id="compliance-status-heading">
              Compliance status
            </Policies.Subheading>
            <Policies.Paragraph>
              This website is partially compliant with the{" "}
              <OakLink href="https://www.w3.org/TR/WCAG22/">
                Web Content Accessibility Guidelines version 2.2 AA standard
              </OakLink>
              , due to the non-compliances listed below.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="non-accessible-content">
            <Policies.Subheading tag="h3" id="non-accessible-content-heading">
              Non-accessible content
            </Policies.Subheading>
            <Policies.Paragraph>
              The content listed below is non-accessible for the following
              reasons:
            </Policies.Paragraph>
            <Policies.Subheading tag="h4" id="disproportionate-burden-heading">
              Disproportionate burden
            </Policies.Subheading>
            <Policies.Paragraph>
              We have assessed the cost of fixing the issues listed below. We
              believe that doing so now would be a{" "}
              <OakLink href="https://www.legislation.gov.uk/uksi/2018/952/regulation/7/made">
                disproportionate burden
              </OakLink>{" "}
              within the meaning of the accessibility regulations.
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="disproportionate-burden-heading"
              items={[languageIdentificationIssue]}
            />
          </Policies.Section>

          <Policies.Section id="improving-accessibility">
            <Policies.Subheading id="improving-accessibility-heading">
              What are we doing to improve accessibility
            </Policies.Subheading>
            <Policies.Paragraph>
              This website is an alpha. An alpha is an early, working version of
              a service, built to test ideas and learn what users need before
              the full service is built.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Because this version of the website will be replaced, the
              accessibility issues listed on this page will not be fixed here.
              Instead, a record is being kept of each issue and how it could be
              fixed. We’ll share this record with the DfE’s digital team, who
              are building the next version of the service (known as the beta).
              That way, the issues can be fixed as the new version is built.
            </Policies.Paragraph>
            <Policies.Paragraph>
              The website is still being tested for accessibility while it is in
              alpha. It has been checked using automated tools and manual
              testing with screen readers, keyboard-only navigation and browser
              zoom.
            </Policies.Paragraph>
            <Policies.Paragraph>
              If you find a problem that isn’t listed on this page, please let
              us know using the contact details above. It will be added to the
              record shared with the DfE.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="preparation">
            <Policies.Subheading id="preparation-heading">
              Preparation of this accessibility statement
            </Policies.Subheading>
            <Policies.Paragraph>
              This statement was prepared on {LAST_UPDATED}. It was last
              reviewed on {LAST_UPDATED}.
            </Policies.Paragraph>
          </Policies.Section>
        </ContentColumn>
      </OakMaxWidth>
    </OakBox>
  );
}
