"use client";

import {
  OakBox,
  OakBreadcrumbs,
  OakFlex,
  OakHeading,
  OakLink,
  OakMaxWidth,
} from "@oaknational/oak-components";
import Link from "next/link";

import ContentColumn from "@/components/atoms/ContentColumn";
import { Policies } from "@/components/atoms/Policies";
import { GOV_PUBLIC_CONSULTATION_URL } from "@/config/constants";

const OGL_URL =
  "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/";
const OAK_GITHUB_URL = "https://github.com/oaknational";

// External links open in the same tab, matching the other policy pages.
export default function TermsAndConditions() {
  return (
    <OakBox $background="bg-neutral">
      <OakMaxWidth>
        <OakFlex
          $ph={["spacing-20", "spacing-40", "spacing-0"]}
          $pt="spacing-24"
          $pb="spacing-12"
        >
          <OakBreadcrumbs
            breadcrumbs={[
              { text: "Home", href: "/" },
              { text: "Terms and conditions" },
            ]}
          />
        </OakFlex>
      </OakMaxWidth>
      <OakMaxWidth $justifyContent="center" $alignItems="center">
        <ContentColumn>
          <Policies.Section id="terms-and-conditions">
            <OakHeading
              tag="h1"
              id="terms-and-conditions-heading"
              $font={["heading-4", "heading-3"]}
            >
              Terms and conditions: national curriculum alpha
            </OakHeading>
            <Policies.Paragraph>Updated 30th November 2026</Policies.Paragraph>
            <Policies.Paragraph>
              These terms and conditions of use apply to Oak’s alpha website
              (referred to as our website) at{" "}
              <OakLink href="https://www.nationalcurriculum.uk/">
                www.nationalcurriculum.uk
              </OakLink>
              , the digital national curriculum alpha.
            </Policies.Paragraph>
            <Policies.Paragraph>
              These terms and conditions also apply to all of our services on
              our website, including its data services (see section 5).
            </Policies.Paragraph>
            <Policies.Paragraph>
              If you continue to browse or use our website, and/or use any of
              our services, you are agreeing to comply with and be bound by the
              following terms and conditions of use.
            </Policies.Paragraph>
            <Policies.Paragraph>
              The terms “Oak”, “us” and “we” refer to Oak National Academy
              Limited, which runs the website on behalf of the Department for
              Education (“DfE”). The term “you” refers to the user or viewer of
              our website or user of any of our services.
            </Policies.Paragraph>
            <Policies.Paragraph>
              The use of this website and any of our services on it is subject
              to the following terms and conditions, which we can update at any
              time without notice:
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="this-is-an-alpha">
            <Policies.Subheading id="this-is-an-alpha-heading">
              1. This is an alpha
            </Policies.Subheading>
            <Policies.Paragraph>
              Our website is an alpha: an early version that we are using to
              test how the national curriculum works as data. This means that:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="this-is-an-alpha-heading"
              items={[
                "content, data, identifiers and features may change or be removed at any time without notice;",
                "our website may contain errors, and some known issues (including some accessibility issues) won’t be fixed during the alpha;",
                "our website and services may be unavailable at times; and",
                "Oak may close our website at any time, for example when DfE launches a beta service.",
              ]}
            />
            <Policies.Paragraph>
              You should not rely on our website, its data or its services for
              any purpose where an error, change or interruption would cause you
              a problem.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="draft-national-curriculum">
            <Policies.Subheading id="draft-national-curriculum-heading">
              2. The draft national curriculum
            </Policies.Subheading>
            <Policies.Paragraph>
              The national curriculum content on our website is a draft,
              published for public consultation. It is not final, and it may
              change after the consultation.
            </Policies.Paragraph>
            <Policies.Paragraph>
              It is not the statutory national curriculum that schools must
              follow. Schools should continue to follow the current statutory
              national curriculum, published on{" "}
              <OakLink href="https://www.gov.uk/government/collections/national-curriculum">
                GOV.UK
              </OakLink>
              , until DfE publishes the final version and confirms when it takes
              effect. You should not align your school’s curriculum to this
              draft.
            </Policies.Paragraph>
            <Policies.Paragraph>
              If you want to comment on the draft national curriculum itself,
              please respond to the DfE’s{" "}
              <OakLink href={GOV_PUBLIC_CONSULTATION_URL}>
                public consultation
              </OakLink>
              . We can’t accept consultation responses. If you spot a mistake in
              how we have presented the draft on our website, please tell us
              (see section 15).
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="using-our-website">
            <Policies.Subheading id="using-our-website-heading">
              3. Using our website
            </Policies.Subheading>
            <Policies.List
              aria-labelledby="using-our-website-heading"
              items={[
                "We are continually striving to improve our website and services, which are being updated all the time. We can change or remove content at any time without notice.",
                <>
                  You agree:
                  <Policies.List
                    nested
                    items={[
                      "to use our website and services for lawful purposes only;",
                      "to use our website and services in a way which does not infringe the rights of, or restrict or inhibit the use and enjoyment of them by anyone else;",
                      "not to include any information which identifies an individual (including any pupil) in any feedback you send us;",
                      <>
                        not to engage in any malicious activities, when using
                        our website and services, including but not limited to:
                        <Policies.List
                          nested
                          items={[
                            "unauthorised access to the website’s systems and data;",
                            "distribution of malware, viruses or any other malicious code;",
                            "attempting to disrupt or impair the functionality or availability of the website and services;",
                            "engaging in any activities which violate the privacy or security of users of the website and services;",
                            "engaging in any activities which attempt to manipulate the website or any interactive products provided on it or any of our services to create, disseminate, or promote inappropriate, harmful, or malicious content and/or mis-information, including misleading versions of the national curriculum.",
                          ]}
                        />
                      </>,
                    ]}
                  />
                </>,
                "Oak owns all rights, title, and interest in and to the website and the services offered, except for the national curriculum content and data, which is Crown copyright (see sections 4 and 6).",
              ]}
            />
            <Policies.Paragraph>
              Oak reserves the right to remove or modify your rights to use this
              website and our services if your use does not comply with these
              terms and conditions.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="using-national-curriculum-content">
            <Policies.Subheading id="using-national-curriculum-content-heading">
              4. Using national curriculum content from our website
            </Policies.Subheading>
            <Policies.Paragraph>
              The national curriculum is © Crown copyright. The national
              curriculum content and data on our website, including data you
              access through our data services, is made available to use under
              an <OakLink href={OGL_URL}>Open Government Licence</OakLink> (OGL)
              v3.0, except where otherwise stated. Subject to the disclaimers
              provided in section 9 of these Terms and Conditions, this means
              that you are free to use it in the following ways (referred to as
              “use” below):
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="using-national-curriculum-content-heading"
              items={[
                "copy, publish, distribute and transmit the content;",
                "adapt the content;",
                "exploit the content commercially and non-commercially for example, by combining it with other information, or by including it in your own product or application.",
              ]}
            />
            <Policies.Paragraph>
              When using this content on an Open Government Licence you must:
            </Policies.Paragraph>
            <Policies.List
              items={["Include the following attribution statement:"]}
            />
            <Policies.Paragraph>
              “Contains public sector information licensed under the Open
              Government Licence v3.0.”
            </Policies.Paragraph>
            <Policies.List
              items={[
                <>
                  Provide a link to the terms of the OGL licence:{" "}
                  <OakLink href={OGL_URL} style={{ overflowWrap: "anywhere" }}>
                    {OGL_URL}
                  </OakLink>
                </>,
                "Make it clear if you have changed the content, and do not present your version as the official or statutory national curriculum.",
                "Respect the rights of third parties for content which contains third-party copyright, trademarks or other licensing restrictions. So far as reasonably practicable, Oak have marked content that is not covered by the OGL licence.",
              ]}
            />
            <Policies.Paragraph>
              The use of the Oak or DfE names, logos or branding is not covered
              by the OGL licence. See section 6 for further information.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="using-the-data-services">
            <Policies.Subheading id="using-the-data-services-heading">
              5. Using the data services
            </Policies.Subheading>
            <Policies.Paragraph>
              Our data services for the digital national curriculum are
              available on{" "}
              <OakLink href="https://github.com/oaknational/national-curriculum-dataset">
                a public GitHub repository
              </OakLink>
              . You can use our data services to access national curriculum data
              in your own tools and applications. The data is licensed under the
              OGL as set out in section 4. When you use our data services, you
              agree:
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="using-the-data-services-heading"
              items={[
                "to use them fairly;",
                "not to try to circumvent access controls or other technical limits; and",
                "that the data model, identifiers and endpoints may change or be withdrawn without notice.",
              ]}
            />
            <Policies.Paragraph>
              We may limit, suspend or withdraw access to our data services at
              any time, for example to protect our website or if your use does
              not comply with these terms and conditions.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="intellectual-property">
            <Policies.Subheading id="intellectual-property-heading">
              6. Intellectual property rights and copyright
            </Policies.Subheading>
            <Policies.Paragraph>
              We are committed to respecting copyright, intellectual property
              and other rights of third parties.
            </Policies.Paragraph>
            <Policies.Paragraph>
              We are and will remain the exclusive owners of the website and its
              original content, features and functionality, other than the
              national curriculum content and data, which is Crown copyright. It
              is protected by copyright, trademark and other laws of England and
              Wales. All intellectual property rights in all content comprising
              or contained within our website is owned by us and other copyright
              owners as specified.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Requests to change the content of the draft national curriculum
              itself should be made through the DfE’s public consultation (see
              section 2).
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="links-from-our-website">
            <Policies.Subheading id="links-from-our-website-heading">
              7. Links from our website
            </Policies.Subheading>
            <Policies.Paragraph>
              From time to time, this website may also include links to other
              websites (“linked platforms”). We provide these links for your
              convenience. They do not signify that we endorse these linked
              platforms and we accept no responsibility for
            </Policies.Paragraph>
            <Policies.List
              aria-labelledby="links-from-our-website-heading"
              items={[
                "the content of the linked platforms;",
                "the protection of any information you give to the linked platforms;",
                "any loss or damage that may arise from your use of these linked platforms or any additional platforms they link to.",
              ]}
            />
            <Policies.Paragraph>
              You should read all terms and conditions, privacy policies and end
              user licences which relate to these linked platforms before you
              use them.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="links-to-our-website">
            <Policies.Subheading id="links-to-our-website-heading">
              8. Links to our website
            </Policies.Subheading>
            <Policies.Paragraph>
              Whilst we welcome you linking your own website or organisation to
              this website (or providing a link to this website in your
              documentation), you must NOT say your organisation or website is
              associated with or endorsed by Oak or by DfE.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="disclaimer">
            <Policies.Subheading id="disclaimer-heading">
              9. Disclaimer for our website and services
            </Policies.Subheading>
            <Policies.List
              aria-labelledby="disclaimer-heading"
              items={[
                "The contents of the pages of this website are for your general information and use only;",
                "The information and data are licensed “as is” and Oak and DfE exclude all representations, warranties, obligations and liabilities in relation to the information and data to the maximum extent permitted by law;",
                <>
                  Whilst we make every effort to ensure the content of our
                  website and our services is:
                  <Policies.List
                    nested
                    items={[
                      "current",
                      "secure",
                      "accurate",
                      "complete",
                      "free from bugs or viruses;",
                    ]}
                  />
                </>,
              ]}
            />
            <Policies.Paragraph>
              neither Oak nor DfE nor any third parties provide any warranty or
              guarantee as to the accuracy, timeliness, performance,
              completeness or suitability of the information and materials found
              or offered on this website and provide in our services for any
              particular purpose. You acknowledge that such information and
              materials may contain inaccuracies or errors. Oak expressly
              excludes liability for any such inaccuracies or errors and we
              shall not be liable for any loss, injury or damage of any kind
              caused by its use;
            </Policies.Paragraph>
            <Policies.List
              items={[
                "Your use of any information or materials on this website or its data services is entirely at your own risk, for which we shall not be liable. It is your responsibility to ensure that any products, services or information made available through this website meet your specific requirements;",
                "We are not responsible for any decisions or actions taken based on the draft national curriculum content on this website, including decisions about your school’s curriculum (see section 2);",
                "Unauthorised use of this website and services may result in a claim for damages and/or be a criminal offence. We will share information and co-operate with law enforcement agencies, when required by law to do so.",
              ]}
            />
          </Policies.Section>

          <Policies.Section id="information-about-you">
            <Policies.Subheading id="information-about-you-heading">
              10. Information about you and your visits to our website, and
              accessibility
            </Policies.Subheading>
            <Policies.Paragraph>
              We collect information about you, including how you use our
              website, so that we can improve it and report to DfE, in
              accordance with our{" "}
              <OakLink element={Link} href="/privacy-policy">
                privacy notice
              </OakLink>{" "}
              and{" "}
              <OakLink element={Link} href="/cookie-policy">
                cookie policy
              </OakLink>{" "}
              for this website.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Our{" "}
              <OakLink element={Link} href="/accessibility">
                accessibility statement
              </OakLink>{" "}
              explains how accessible our website is and lists the known
              accessibility issues.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="virus-protection">
            <Policies.Subheading id="virus-protection-heading">
              11. Virus protection
            </Policies.Subheading>
            <Policies.Paragraph>
              We make every effort to check and test our website for viruses at
              every stage of production.
            </Policies.Paragraph>
            <Policies.Paragraph>
              You must ensure that the way you use our website and services does
              not expose you to the risk of viruses, malicious computer code or
              other forms of interference which may damage your computer system.
            </Policies.Paragraph>
            <Policies.Paragraph>
              We are not responsible for any loss, disruption or damage to your
              data or computer system which might happen when you use our
              website or services.
            </Policies.Paragraph>
            <Policies.Paragraph>
              You must not introduce viruses, trojans, worms, logic bombs or any
              other material which is malicious or technologically harmful to
              our website or services.
            </Policies.Paragraph>
            <Policies.Paragraph>
              You must not attack or try to gain unauthorised access to our
              website or any server, computer or database connected to it. We
              will report any attacks or attempts to the relevant law
              enforcement authorities.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="open-source-code-licence">
            <Policies.Subheading id="open-source-code-licence-heading">
              12. Open Source Code licence
            </Policies.Subheading>
            <Policies.Paragraph>
              We aim to make the code of Oak’s applications open-source where
              possible. You are able to find this in{" "}
              <OakLink href={OAK_GITHUB_URL}>
                Oak National Academy’s GitHub
              </OakLink>
              . Where our code is open source, it is licensed under the{" "}
              <OakLink href="https://mit-license.org/">MIT License</OakLink>.
            </Policies.Paragraph>
            <Policies.Paragraph>
              The code for this website and its knowledge graph is open source,
              and each repository includes its own licence. Where a repository
              also contains national curriculum data, that data is licensed
              under the OGL (see section 4), not the MIT License.
            </Policies.Paragraph>
            <Policies.Paragraph>
              This allows you to use the code in a variety of ways, including
              copying, modifying, merging, publishing and distributing.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Neither we nor any third parties provide any warranty or guarantee
              as to the accuracy, timeliness, performance, completeness or
              suitability of the code. You acknowledge that it may contain
              inaccuracies or errors and we expressly exclude liability for any
              such inaccuracies or errors and we shall not be liable for any
              loss, injury or damage of any kind caused by its use.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Your use of the code is entirely at your own risk, for which we
              shall not be liable. It shall be your own responsibility to ensure
              that the code meets your specific requirements. Unauthorised use
              of it may lead to a claim for damages and/or be a criminal
              offence.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="governing-law">
            <Policies.Subheading id="governing-law-heading">
              13. Governing law and disputes
            </Policies.Subheading>
            <Policies.Paragraph>
              These terms and conditions are governed by and construed in
              accordance with the laws of England and Wales.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Any dispute relating to these terms and conditions, or your use of
              our website (whether it be contractual or non-contractual) will be
              subject to the exclusive jurisdiction of the courts of England and
              Wales.
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="these-terms-and-conditions">
            <Policies.Subheading id="these-terms-and-conditions-heading">
              14. These terms and conditions
            </Policies.Subheading>
            <Policies.Paragraph>
              We are not liable if we fail to comply with these terms and
              conditions because of circumstances beyond our control.
            </Policies.Paragraph>
            <Policies.Paragraph>
              We may decide not to exercise or enforce any right available to us
              under these terms and conditions. We may decide to exercise or
              enforce that right at a later date. Doing this once does not mean
              that we automatically waive the right on any other occasion.
            </Policies.Paragraph>
            <Policies.Paragraph>
              If any of these terms and conditions is held to be invalid,
              unenforceable or illegal for any reason, the remaining terms and
              conditions will still apply.
            </Policies.Paragraph>
            <Policies.Paragraph>
              Changes to these terms and conditions may be made at any time, for
              example if our website changes, so please check them regularly. We
              will change the date at the top of this page when we update them.
            </Policies.Paragraph>
            <Policies.Paragraph>
              By continuing to use our website after the terms and conditions
              have been updated, you agree to any changes.
            </Policies.Paragraph>
            <Policies.Paragraph>
              These terms and conditions apply to this website only. Your use of
              other Oak websites and services is covered by{" "}
              <OakLink href="https://www.thenational.academy/legal/terms-and-conditions">
                Oak’s main terms and conditions
              </OakLink>
              .
            </Policies.Paragraph>
          </Policies.Section>

          <Policies.Section id="contact-us">
            <Policies.Subheading id="contact-us-heading">
              15. Contact us
            </Policies.Subheading>
            <Policies.Paragraph>
              If you have any questions, comments or requests, require further
              information, want to report a mistake in how the draft national
              curriculum is presented on our website or are not sure if content
              you wish to use is covered by OGL, please contact{" "}
              <OakLink href="mailto:help@thenational.academy">
                help@thenational.academy
              </OakLink>
              . You can also give feedback on the code by opening an issue in
              the relevant repository on{" "}
              <OakLink href={OAK_GITHUB_URL}>
                Oak National Academy’s GitHub
              </OakLink>
              .
            </Policies.Paragraph>
          </Policies.Section>
        </ContentColumn>
      </OakMaxWidth>
    </OakBox>
  );
}
