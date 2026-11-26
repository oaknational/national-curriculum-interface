export const Category = {
  BY_KEY_STAGE: "by-keystage",
  BY_STRAND: "by-strand",
} as const;

export type Category = (typeof Category)[keyof typeof Category];

export const HIGHER_TAG_LABEL = "Higher";

export const PUBLIC_CONSULTATION_URL =
  "https://consult.education.gov.uk/curriculum-strategy/education-for-all-a-national-curriculum/";

export const GOV_PUBLIC_CONSULTATION_URL =
  "https://www.gov.uk/government/consultations/education-for-all-a-national-curriculum-with-ambition-for-every-child";
