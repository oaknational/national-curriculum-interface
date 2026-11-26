import { describe, expect, test } from "vitest";

import { store } from "./basic";

import { getIdForSlug } from "@/utils/fixture";
import { isPhoneme, splitPhonemeName } from "@/utils/phoneme";
import { SubContentDescriptor } from "@/schemas";

// French, Spanish, German.
const LANGUAGE_COUNT = 3;

const translationsOf = ({
  supporting_guidance: guidance,
}: SubContentDescriptor) =>
  typeof guidance === "string" ? [guidance] : (guidance ?? []);

/**
 * Languages vocabulary word lists mirror the production shape: a `vocabulary` strand
 * under the `languages` sub-subject, sub-strands per word class, `word-list` content
 * descriptors, and sub-content descriptors holding one English lemma each, its
 * translations carried on `supporting_guidance` in French, Spanish, German order.
 */
describe("fixtures/basic Languages vocabulary", () => {
  const vocabularyStrand = store.strand.find(
    (strand) => strand.slug === "vocabulary",
  );

  const wordListDescriptors = store.contentdescriptor.filter(
    (cd) => cd.type === "word-list",
  );

  const lemmas = store.subcontentdescriptor.filter((scd) =>
    wordListDescriptors.some((cd) => cd._id === scd._contentDescriptorId),
  );

  test("hangs a vocabulary strand off the languages sub-subject", () => {
    expect(vocabularyStrand).toBeDefined();
    expect(vocabularyStrand?._subSubjectId).toBe(
      getIdForSlug("languages", "sub-subject"),
    );
  });

  test("builds word-list content descriptors under that strand", () => {
    expect(wordListDescriptors.length).toBeGreaterThan(0);

    const vocabularySubStrandIds = store.substrand
      .filter((subStrand) => subStrand._strandId === vocabularyStrand?._id)
      .map((subStrand) => subStrand._id);

    for (const cd of wordListDescriptors) {
      expect(vocabularySubStrandIds).toContain(cd._subStrandId);
    }
  });

  test("gives every word-list content descriptor lemmas to render", () => {
    for (const cd of wordListDescriptors) {
      const own = lemmas.filter((scd) => scd._contentDescriptorId === cd._id);
      expect(own.length).toBeGreaterThan(0);
    }
  });

  test("translates lemmas into french, spanish and german", () => {
    const fullyTranslated = lemmas.filter(
      (scd) => translationsOf(scd).filter(Boolean).length === LANGUAGE_COUNT,
    );

    expect(fullyTranslated.length).toBeGreaterThan(0);
  });

  // Position identifies the language, so an untranslated word has to hold a blank entry
  // rather than drop one - dropping would shunt German into the Spanish column.
  test("keeps every lemma's list one entry per language", () => {
    for (const scd of lemmas) {
      expect(translationsOf(scd)).toHaveLength(LANGUAGE_COUNT);
    }
  });

  // A sample row can lack a language value. Include a gap to exercise the
  // table’s dash fallback without shifting the remaining columns.
  test("includes a lemma with a missing translation", () => {
    const withGap = lemmas.filter((scd) =>
      translationsOf(scd).some((translation) => !translation),
    );

    expect(withGap.length).toBeGreaterThan(0);
  });

  // Accents and inline gender markers must survive authoring untouched.
  test("keeps accented characters and gender markers intact", () => {
    const translations = lemmas.flatMap(translationsOf);

    expect(
      translations.some((value) => /[áéíóúüñçàèìòùäöß¡]/i.test(value)),
    ).toBe(true);
    expect(translations.some((value) => value.includes("(m)"))).toBe(true);
  });

  test("does not disturb the english vocabulary sub-strand", () => {
    const englishVocabulary = store.substrand.find(
      (subStrand) => subStrand.slug === "vocabulary",
    );

    expect(englishVocabulary).toBeDefined();
    expect(englishVocabulary?._strandId).toBe(
      getIdForSlug("grammar-and-vocabulary", "strand"),
    );
  });
});

// `design-process` mirrors the Creating strand, which has no sub-strand split
// of its own. `exploring-ideas` does the same for Exploring, as its only
// sub-strand.
const duplicateSlugs = ["design-process", "exploring-ideas"];

describe("fixtures/basic duplicatesStrand", () => {
  test.each(duplicateSlugs)("flags %s as duplicating its strand", (slug) => {
    const duplicate = store.substrand.find(
      (subStrand) => subStrand.slug === slug,
    );

    expect(duplicate?.duplicatesStrand).toBe(true);
  });

  test("leaves every other sub-strand as not duplicating its strand", () => {
    const nonDuplicates = store.substrand.filter(
      (subStrand) => !duplicateSlugs.includes(subStrand.slug),
    );

    for (const subStrand of nonDuplicates) {
      expect(subStrand.duplicatesStrand).toBe(false);
    }
  });
});

/**
 * Languages phonics mirrors the production shape: a `phonics` strand under the
 * `languages` sub-subject, one sub-strand per table, and `phoneme` content
 * descriptors on the combined KS2-3 key stage carrying French, Spanish and German
 * language variants.
 */
describe("fixtures/basic Languages phonics", () => {
  const phonicsStrand = store.strand.find(
    (strand) => strand.slug === "phonics",
  );
  const phonicsSubStrandIds = store.substrand
    .filter((subStrand) => subStrand._strandId === phonicsStrand?._id)
    .map((subStrand) => subStrand._id);
  const phonemes = store.contentdescriptor.filter(isPhoneme);

  test("hangs a phonics strand off the languages sub-subject", () => {
    expect(phonicsStrand?._subSubjectId).toBe(
      getIdForSlug("languages", "sub-subject"),
    );
  });

  test("puts phonemes under every phonics sub-strand, on KS2-3", () => {
    expect(phonicsSubStrandIds).toHaveLength(5);
    for (const subStrandId of phonicsSubStrandIds) {
      expect(phonemes.some((cd) => cd._subStrandId === subStrandId)).toBe(true);
    }
    for (const cd of phonemes) {
      expect(phonicsSubStrandIds).toContain(cd._subStrandId);
      expect(cd.keystage).toBe("ks2&ks3");
    }
  });

  test("names every phoneme with a symbol line and a description", () => {
    for (const cd of phonemes) {
      const { symbol, description } = splitPhonemeName(cd.name);
      expect(symbol).toMatch(/^\/.+\/$/);
      expect(description).not.toBe("");
    }
  });

  test("gives every phoneme one variant per language it lists", () => {
    for (const cd of phonemes) {
      const languages = (cd.languageVariants ?? []).map((v) => v.language);
      expect(languages.length).toBeGreaterThan(0);
      expect(new Set(languages).size).toBe(languages.length);
    }
  });

  // The table renders both shapes of an unused language: authored "not used in
  // …" text, and a language with no variant at all.
  test("includes a phoneme marked not used and one missing a language", () => {
    const variants = phonemes.map((cd) => cd.languageVariants ?? []);
    expect(
      variants.some((list) =>
        list.some((v) => v.graphemes.startsWith("not used in")),
      ),
    ).toBe(true);
    expect(variants.some((list) => list.length < LANGUAGE_COUNT)).toBe(true);
  });
});
