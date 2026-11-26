import type { PolicyConsent } from "@oaknational/oak-components";

export const COOKIE_CONSENT_KEY = "nc_cookie_consent";

export enum COOKIE_CONSENT_POLICY_IDS {
  STRICTLY_NECESSARY = "1",
  STATISTICS = "2",
}

export const COOKIE_CONSENT_POLICIES: PolicyConsent[] = [
  {
    consentState: "granted",
    isStrictlyNecessary: true,
    policyDescription:
      "Any cookies required for the website to function properly.",
    policyId: COOKIE_CONSENT_POLICY_IDS.STRICTLY_NECESSARY,
    policyLabel: "Strictly necessary",
    policyParties: [],
  },
  {
    consentState: "pending",
    isStrictlyNecessary: false,
    policyDescription:
      "Statistics and analytics that allow us to see usage, find bugs and issues, and improve the service.",
    policyId: COOKIE_CONSENT_POLICY_IDS.STATISTICS,
    policyLabel: "Statistics",
    policyParties: [
      {
        name: "PostHog",
        url: "https://posthog.com/privacy",
      },
    ],
  },
];
