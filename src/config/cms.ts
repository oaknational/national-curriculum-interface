import type { Metadata } from "next";

import { stemToPortableText } from "@/utils/portableText";

/**
 * Shared page copy, kept separate from view components.
 */
export const siteTitle = "Digital national curriculum";

export function pageTitle(
  subjectNameOrLabel: string,
  pageLabel?: string,
): string {
  if (pageLabel === undefined) {
    return `${subjectNameOrLabel} - ${siteTitle}`;
  }
  return `${subjectNameOrLabel}: ${pageLabel} - ${siteTitle}`;
}

export function pageMetadata(path: string, title: string): Metadata {
  return {
    title,
    alternates: { canonical: path },
    openGraph: {
      title,
      url: path,
      siteName: siteTitle,
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: siteTitle,
        },
      ],
    },
  };
}

export type GlossaryPageCopy = {
  intro: string[];
  termsInDefinitions: { title: string; paragraphs: string[] };
  termsTitle: string;
};

export const cmsGlossary: {
  overview: { linkText: string };
  /** Each full glossary page's copy, by sub-subject slug. */
  pages: Record<string, GlossaryPageCopy>;
} = {
  overview: {
    linkText: "View {subject} glossary",
  },
  pages: {
    english: {
      intro: [
        `The following glossary includes all the technical grammatical terms used in the
programmes of study for English, as well as others that might be useful. It is intended as
an aid for teachers, not as the body of knowledge that should be learnt by pupils. Apart
from a few which are used only in schools (for example, root word), the terms below are
used with the meanings defined here in most modern books on English grammar. It is
recognised that there are different schools of thought on grammar, but the terms defined here clarify those being used in the programmes of study. For further details, teachers
should consult the many books that are available.`,
      ],
      termsInDefinitions: {
        title: "Terms in definitions",
        paragraphs: [
          "Some definitions contain highlighted glossary terms. Select a highlighted term to open its definition without leaving this page.",
        ],
      },
      termsTitle: "Terms",
    },
  },
};

/** A sub-subject's full glossary page copy, if it has one. */
export function glossaryPageCopy(
  subjectSlug: string,
): GlossaryPageCopy | undefined {
  return Object.hasOwn(cmsGlossary.pages, subjectSlug)
    ? cmsGlossary.pages[subjectSlug]
    : undefined;
}

export function withSubjectName(copy: string, subjectName: string) {
  return copy.replaceAll("{subject}", subjectName);
}

export const cmsNotFoundPage = {
  title: "404",
  subtitle: "Page Not Found",
  portableText: [
    stemToPortableText("If you entered a web address, check it is correct."),
    stemToPortableText(
      'You can <a href="/">browse from the homepage</a> or use the menu above to find the information you need.',
    ),
  ],
} as const;
