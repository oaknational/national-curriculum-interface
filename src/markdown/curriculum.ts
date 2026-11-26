import {
  blocks,
  bullet,
  entries,
  markdownLink,
  markdownText,
  textSection,
} from "./text";

import type {
  ContentDescriptor,
  Glossary,
  SubContentDescriptor,
} from "@/schemas";
import { isRsheSubject } from "@/utils/data";
import { isChoiceSetDescriptor, isHigherDescriptor } from "@/utils/descriptor";
import {
  HISTORY_CONTENT_GUIDANCE,
  PHONICS_GUIDANCE,
  RSHE_GUIDANCE,
  RSHE_GUIDANCE_URL,
} from "@/utils/curriculum-guidance";
import { aimsIntro, yearOrKeyStageLabel } from "@/utils/format";
import { splitPhonemeName } from "@/utils/phoneme";
import { isGroupedByPhase } from "@/utils/phase";
import { sortMixed } from "@/utils/sorting";
import type {
  SubjectTree,
  YearAndKeyStageContent,
} from "@/utils/store-helpers";
import { scienceDeliveryMessage } from "@/components/molecules/ScienceDeliveryBanner/messages";
import {
  getPracticesTitle,
  isSubjectPracticesVisible,
  isToolsAndDatasetsVisible,
} from "@/components/organisms/Overview/overviewSectionPresence";

type Descriptor = ContentDescriptor | SubContentDescriptor;

function sameText(
  left: string | null | undefined,
  right: string | null | undefined,
): boolean {
  const normalize = (value: string | null | undefined) =>
    (value ?? "").trim().replace(/\s+/g, " ");
  return normalize(left) === normalize(right);
}

function supportingText(descriptor: Descriptor): string {
  return blocks(
    nonStatutory("Non-statutory guidance", descriptor.supporting_guidance),
    nonStatutory("Non-statutory examples", descriptor.examples),
  );
}

function nonStatutory(label: string, value: Descriptor["examples"]): string {
  const points = entries(value);
  return points.length
    ? `**${label}**\n\n${points.map((point) => bullet(markdownText(point))).join("\n\n")}`
    : "";
}

function statement(descriptor: Descriptor): string {
  return `${isHigherDescriptor(descriptor) ? "**Higher:** " : ""}${markdownText(descriptor.name.trim())}`;
}

function translationsOf(lemma: SubContentDescriptor): string[] {
  // Position identifies the language. Do not remove blank entries before
  // assigning labels, or a missing Spanish translation becomes German.
  return typeof lemma.supporting_guidance === "string"
    ? [lemma.supporting_guidance]
    : (lemma.supporting_guidance ?? []);
}

function vocabularyListItem(lemma: SubContentDescriptor): string {
  const translations = translationsOf(lemma);
  return bullet(
    blocks(
      statement(lemma),
      ...translations.map((translation, index) =>
        translation.trim()
          ? `**${["French", "Spanish", "German"][index] ?? `Language ${index + 1}`} (non-statutory vocabulary):** ${markdownText(translation)}`
          : "",
      ),
      nonStatutory("Non-statutory examples", lemma.examples),
    ),
  );
}

function phonemeListItem(descriptor: ContentDescriptor): string {
  const { symbol, description } = splitPhonemeName(descriptor.name);
  return bullet(
    blocks(
      `**Sound/phoneme:** ${markdownText(symbol)}`,
      description &&
        `**Non-statutory phoneme description:** ${markdownText(description)}`,
      ...(descriptor.languageVariants ?? []).map((variant) =>
        blocks(
          `**${markdownText(variant.language.charAt(0).toUpperCase() + variant.language.slice(1))}**`,
          variant.graphemes.trim() &&
            `Graphemes: ${markdownText(variant.graphemes)}`,
          nonStatutory("Non-statutory examples", variant.examples),
        ),
      ),
      supportingText(descriptor),
    ),
  );
}

function tableText(value: string): string {
  return (
    markdownText(value, { inlineMath: true })
      // Tables consume one backslash before a pipe, even inside a maths token.
      // Add that structural escape so the reader recovers the original TeX.
      .replace(/\$\$[\s\S]*?\$\$|\$(?:\\[\s\S]|[^$\\\n])+\$/g, (math) =>
        math.replace(/\|/g, "\\|"),
      )
      .replace(/(?<!\\)\|/g, "\\|")
      .replace(/[ \t]*(?:\r\n?|\n)/g, "<br> ")
  );
}

function tableNotes(label: string, value: Descriptor["examples"]): string {
  const points = entries(value);
  return points.length
    ? `**${label}:** ${points.map(tableText).join("<br> ")}`
    : "";
}

function hasMultilineMath(values: string[]): boolean {
  return values.some((value) =>
    [...value.matchAll(/\$\$[\s\S]*?\$\$/g)].some((match) =>
      /[\r\n]/.test(match[0]),
    ),
  );
}

function vocabularyTable(lemmas: SubContentDescriptor[]): string {
  const values = lemmas.flatMap((lemma) => [
    lemma.name,
    ...translationsOf(lemma),
    ...entries(lemma.examples),
  ]);
  if (hasMultilineMath(values))
    return blocks(...lemmas.map(vocabularyListItem));
  const rows = lemmas.map((lemma) => {
    const translations = translationsOf(lemma);
    const english = [
      `${isHigherDescriptor(lemma) ? "**Higher:** " : ""}${tableText(lemma.name.trim())}`,
      tableNotes("Non-statutory examples", lemma.examples),
      // Preserve unexpected extra entries without assigning them to a named language.
      ...translations
        .slice(3)
        .map((value, index) =>
          tableNotes(
            `Additional non-statutory vocabulary (language ${index + 4})`,
            value,
          ),
        ),
    ]
      .filter(Boolean)
      .join("<br> ");
    const cells = [0, 1, 2].map((index) => {
      const translation = translations[index];
      return translation?.trim() ? tableText(translation) : "—";
    });
    return `| ${[english, ...cells].join(" | ")} |`;
  });
  return blocks(
    "French, Spanish and German vocabulary is non-statutory.",
    [
      "| English statutory word | French | Spanish | German |",
      "| --- | --- | --- | --- |",
      ...rows,
    ].join("\n"),
  );
}

function phonicsTable(descriptors: ContentDescriptor[]): string {
  // A Markdown table cell cannot hold a multiline maths block. Keep such a
  // record's rich content in the existing list layout rather than alter its TeX.
  const values = descriptors.flatMap((descriptor) => [
    descriptor.name,
    ...entries(descriptor.supporting_guidance),
    ...entries(descriptor.examples),
    ...(descriptor.languageVariants ?? []).flatMap((variant) => [
      variant.graphemes,
      ...entries(variant.examples),
    ]),
  ]);
  if (hasMultilineMath(values)) {
    return blocks(...descriptors.map(phonemeListItem));
  }
  const languages = ["french", "spanish", "german"] as const;
  const rows = descriptors.map((descriptor) => {
    const { symbol, description } = splitPhonemeName(descriptor.name);
    const sound = [
      tableText(symbol),
      description &&
        `**Non-statutory phoneme description:** ${tableText(description)}`,
      tableNotes("Non-statutory guidance", descriptor.supporting_guidance),
      tableNotes("Non-statutory examples", descriptor.examples),
    ]
      .filter(Boolean)
      .join("<br> ");
    const cells = languages.map((language) => {
      const variants = (descriptor.languageVariants ?? []).filter(
        (variant) => variant.language === language,
      );
      const content = variants
        .flatMap((variant) => [
          variant.graphemes.trim() &&
            `**Graphemes:** ${tableText(variant.graphemes)}`,
          tableNotes("Non-statutory examples", variant.examples),
        ])
        .filter(Boolean)
        .join("<br> ");
      return content || "—";
    });
    return `| ${[sound, ...cells].join(" | ")} |`;
  });
  return [
    "| Sound/phoneme (statutory) | French | Spanish | German |",
    "| --- | --- | --- | --- |",
    ...rows,
  ].join("\n");
}

function descriptorBlock(
  descriptor: ContentDescriptor,
  children: SubContentDescriptor[],
): string {
  if (descriptor.type === "phoneme") return phonicsTable([descriptor]);
  // A choice set's children are non-statutory content to select from; every
  // other descriptor's children remain statutory, as in the UI.
  const guidanceChildren = isChoiceSetDescriptor(descriptor);
  const childLabel =
    descriptor.type === "word-list"
      ? "English statutory words"
      : guidanceChildren
        ? "Non-statutory content choices"
        : "";
  const notes = supportingText(descriptor);
  // Without a child label, guidance bullets and child statements would merge
  // into one list. A quote block keeps the parent's notes separate from its children.
  const parentNotes =
    children.length > 0 && notes ? notes.replace(/^/gm, "> ") : notes;
  return bullet(
    blocks(
      statement(descriptor),
      parentNotes,
      guidanceChildren &&
        children.length > 0 &&
        markdownText(HISTORY_CONTENT_GUIDANCE),
      children.length > 0 &&
        blocks(
          childLabel && `**${childLabel}**`,
          descriptor.type === "word-list"
            ? vocabularyTable(children)
            : blocks(
                ...children.map((child) =>
                  bullet(blocks(statement(child), supportingText(child))),
                ),
              ),
        ),
    ),
  );
}

export function rsheGuidance(subjectSlug: string): string {
  return isRsheSubject(subjectSlug)
    ? blocks(
        RSHE_GUIDANCE,
        markdownLink("Read the RSHE guidance", RSHE_GUIDANCE_URL),
      )
    : "";
}

export function subjectOverview(tree: SubjectTree): string {
  const subject = tree.subsubject;
  const practices = subject.subject_practices;
  return blocks(
    rsheGuidance(subject.slug),
    textSection("Rationale", subject.rationale),
    subject.aims.length > 0 &&
      blocks(
        "## Aims",
        !isRsheSubject(subject.slug) && markdownText(aimsIntro(subject.name)),
        subject.aims.map((aim) => bullet(markdownText(aim))).join("\n\n"),
      ),
    isToolsAndDatasetsVisible(subject) &&
      textSection(
        "Technological tools and data sets",
        subject.tools_and_datasets,
      ),
    isSubjectPracticesVisible(subject) &&
      practices &&
      blocks(
        `## ${markdownText(getPracticesTitle(subject))}`,
        markdownText(practices.intro ?? ""),
        ...practices.practices.map((practice) =>
          blocks(
            `### ${markdownText(practice.name)}`,
            practice.statements.length === 1
              ? markdownText(practice.statements[0]!)
              : practice.statements
                  .map((point) => bullet(markdownText(point)))
                  .join("\n\n"),
          ),
        ),
        markdownText(practices.notes ?? ""),
      ),
    ...(["ks1", "ks2", "ks3", "ks4"] as const).map((stage) =>
      textSection(
        `${yearOrKeyStageLabel(stage)} overview`,
        subject[`${stage}_description`],
      ),
    ),
  );
}

export function curriculumSlice(
  data: YearAndKeyStageContent,
  viewSlug?: string,
): string {
  return blocks(
    ...data.strands.map((strand) =>
      blocks(
        `## ${markdownText(strand.name)}`,
        markdownText(strand.description ?? ""),
        ...data.subStrands
          .filter((subStrand) => subStrand._strandId === strand._id)
          .map((subStrand) => {
            const repeatsDescription = sameText(
              subStrand.description,
              strand.description,
            );
            // Older snapshots predate the duplicatesStrand flag. Only collapse
            // an unflagged title when its description also matches its parent.
            const duplicatesParent =
              subStrand.duplicatesStrand ||
              (sameText(subStrand.name, strand.name) && repeatsDescription);
            const stageHeading = duplicatesParent ? "###" : "####";
            const descriptors = data.contentdescriptors.filter(
              (cd) => cd._subStrandId === subStrand._id,
            );
            const stages = sortMixed([
              ...new Set(descriptors.map((cd) => cd.yeargroup ?? cd.keystage)),
            ]);
            const hasPhonics = descriptors.some((cd) => cd.type === "phoneme");
            const delivery = scienceDeliveryMessage(
              subStrand.deliverySubjectSlugs,
              subStrand.strandDeliverySubjectSlugs,
            );
            return blocks(
              !duplicatesParent && `### ${markdownText(subStrand.name)}`,
              !repeatsDescription && markdownText(subStrand.description ?? ""),
              delivery && markdownText(delivery),
              markdownText(subStrand.statement ?? ""),
              hasPhonics && PHONICS_GUIDANCE,
              ...stages.map((stage) => {
                const stageDescriptors = descriptors.filter(
                  (descriptor) =>
                    (descriptor.yeargroup ?? descriptor.keystage) === stage,
                );
                const onlyPhonemes = stageDescriptors.every(
                  (descriptor) => descriptor.type === "phoneme",
                );
                return blocks(
                  `${stageHeading} ${markdownText(yearOrKeyStageLabel(stage, { groupByPhase: isGroupedByPhase(data.subSubject.slug) }))}`,
                  viewSlug?.startsWith("year") &&
                    stage.startsWith("ks") &&
                    `This content applies to the whole of ${yearOrKeyStageLabel(stage)}.`,
                  onlyPhonemes && `${stageHeading}# Statutory sounds/phonemes`,
                  onlyPhonemes
                    ? phonicsTable(stageDescriptors)
                    : blocks(
                        ...stageDescriptors.map((descriptor) =>
                          descriptorBlock(
                            descriptor,
                            data.subcontentdescriptors.filter(
                              (child) =>
                                child._contentDescriptorId === descriptor._id,
                            ),
                          ),
                        ),
                      ),
                );
              }),
            );
          }),
      ),
    ),
  );
}

export function glossaryMarkdown(
  glossary: Glossary[],
  headingLevel = 2,
): string {
  return blocks(
    ...glossary.map((term) =>
      blocks(
        `${"#".repeat(headingLevel)} ${markdownText(term.name)}`,
        markdownText(term.description),
        nonStatutory("Non-statutory examples", term.examples),
      ),
    ),
  );
}
