import {
  curriculumSlice,
  glossaryMarkdown,
  rsheGuidance,
  subjectOverview,
} from "./curriculum";
import {
  blocks,
  bullet,
  markdownLink,
  markdownText,
  textSection,
} from "./text";

import { getMany } from "@/backend";
import {
  getYearOrKeyStageDescription,
  getYearOrKeyStageDescriptionTitle,
} from "@/utils/data";
import { hasGlossaryPage } from "@/utils/glossary";
import { isGroupedByPhase, phasesFromContentDescriptors } from "@/utils/phase";
import { sortMixed } from "@/utils/sorting";
import { yearOrKeyStageSlugToText } from "@/utils/format";
import {
  getStrandsWithDescriptors,
  getSubjectTree,
  selectKeystageAndYears,
  selectStrandContent,
  selectYearOrKeyStageContent,
  type SubjectTree,
  type YearAndKeyStageContent,
} from "@/utils/store-helpers";

export type MarkdownParams = { subjectSlug: string; view?: string[] };

const FORMAT_NOTE =
  "Supporting guidance and examples are non-statutory. Mathematical notation is preserved as the original LaTeX.";

function subjectPath(slug: string, view: string[] = []): string {
  return `/subjects/${[slug, ...view].map(encodeURIComponent).join("/")}`;
}

function yearViews(tree: SubjectTree): string[] {
  if (isGroupedByPhase(tree.subsubject.slug)) {
    return phasesFromContentDescriptors(tree.contentdescriptors).map(
      (phase) => phase.slug,
    );
  }
  const { years, keyStages } = selectKeystageAndYears(tree);
  return sortMixed([...years, ...keyStages]);
}

function navigation(tree: SubjectTree): string {
  const link = (label: string, view: string[]) =>
    bullet(
      markdownLink(
        label,
        `/markdown${subjectPath(tree.subsubject.slug, view)}`,
      ),
    );
  return blocks(
    "## Browse Markdown",
    link("Complete subject", []),
    ...yearViews(tree).map((slug) =>
      link(yearOrKeyStageSlugToText(slug), ["by-keystage", slug]),
    ),
    ...getStrandsWithDescriptors(tree).map((strand) =>
      link(strand.name, ["by-strand", strand.slug]),
    ),
    hasGlossaryPage(tree.subsubject.slug, tree.glossary) &&
      link("Glossary", ["glossary"]),
  );
}

function document(title: string, path: string, body: string): string {
  return `${blocks(
    `# ${markdownText(title)}`,
    markdownLink("Website version", path),
    FORMAT_NOTE,
    body,
    markdownLink("All subjects (Markdown)", "/markdown"),
  )}\n`;
}

export async function markdownIndex(): Promise<string> {
  const subjects = await getMany("subsubject");
  return `${blocks(
    "# National curriculum — Markdown",
    "Curriculum content generated directly from the same data as the website. Each subject links to its year, key stage or phase views, strands and available glossary.",
    FORMAT_NOTE,
    ...subjects.map((subject) =>
      bullet(
        markdownLink(subject.name, `/markdown${subjectPath(subject.slug)}`),
      ),
    ),
  )}\n`;
}

/** Prerender browse views; descriptor deep links are generated on demand. */
export async function markdownStaticParams(): Promise<MarkdownParams[]> {
  const subjects = await getMany("subsubject");
  const params = await Promise.all(
    subjects.map(async (subject) => {
      const tree = await getSubjectTree(subject.slug);
      if (!tree) return [];
      const views = [
        [],
        ["by-keystage", "overview"],
        ["by-strand", "overview"],
        ...yearViews(tree).map((slug) => ["by-keystage", slug]),
        ...getStrandsWithDescriptors(tree).map((strand) => [
          "by-strand",
          strand.slug,
        ]),
        ...(hasGlossaryPage(subject.slug, tree.glossary) ? [["glossary"]] : []),
      ];
      return views.map((view) => ({ subjectSlug: subject.slug, view }));
    }),
  );
  return params.flat();
}

function descriptorSlice(
  data: YearAndKeyStageContent,
  kind: string,
  slug: string,
): YearAndKeyStageContent | null {
  const child =
    kind === "sub-content-descriptor"
      ? data.subcontentdescriptors.find((candidate) => candidate.slug === slug)
      : undefined;
  const parent = data.contentdescriptors.find((candidate) =>
    kind === "content-descriptor"
      ? candidate.slug === slug
      : candidate._id === child?._contentDescriptorId,
  );
  if (!parent) return null;
  const subStrands = data.subStrands.filter(
    (subStrand) => subStrand._id === parent._subStrandId,
  );
  return {
    ...data,
    strands: data.strands.filter((strand) =>
      subStrands.some((subStrand) => subStrand._strandId === strand._id),
    ),
    subStrands,
    contentdescriptors: [parent],
    subcontentdescriptors: data.subcontentdescriptors.filter((candidate) =>
      child
        ? candidate._id === child._id
        : candidate._contentDescriptorId === parent._id,
    ),
  };
}

export async function markdownPage({
  subjectSlug,
  view = [],
}: MarkdownParams): Promise<string | null> {
  const tree = await getSubjectTree(subjectSlug);
  if (!tree) return null;
  const path = subjectPath(subjectSlug, view);
  const name = tree.subsubject.name;
  if (view.length === 0) {
    const strands = tree.strands.flatMap((strand) => {
      const slice = selectStrandContent(tree, strand.slug);
      return slice && slice.subStrands.length
        ? [curriculumSlice({ ...slice, strands: [slice.strand] })]
        : [];
    });
    return document(
      name,
      `${subjectPath(subjectSlug)}/by-keystage/overview`,
      blocks(
        subjectOverview(tree),
        navigation(tree),
        ...strands,
        tree.glossary.length > 0 &&
          blocks("## Glossary", glossaryMarkdown(tree.glossary, 3)),
      ),
    );
  }
  if (view.length === 1 && view[0] === "glossary") {
    return hasGlossaryPage(subjectSlug, tree.glossary)
      ? document(`${name} — Glossary`, path, glossaryMarkdown(tree.glossary))
      : null;
  }
  const [category = "", slug = "", kind = "", descriptorSlug = ""] = view;
  if (
    !["by-keystage", "by-strand"].includes(category) ||
    (view.length !== 2 && view.length !== 4)
  )
    return null;
  if (slug === "overview") {
    return view.length === 2
      ? document(
          `${name} — Overview`,
          path,
          blocks(subjectOverview(tree), navigation(tree)),
        )
      : null;
  }
  let data: YearAndKeyStageContent | undefined;
  let label: string;
  if (category === "by-keystage") {
    if (!yearViews(tree).includes(slug)) return null;
    data = selectYearOrKeyStageContent(tree, slug);
    label = yearOrKeyStageSlugToText(slug);
  } else {
    const slice = selectStrandContent(tree, slug);
    data = slice ? { ...slice, strands: [slice.strand] } : undefined;
    label = slice?.strand.name ?? slug;
  }
  if (!data || data.contentdescriptors.length === 0) return null;
  if (view.length === 4) {
    if (!["content-descriptor", "sub-content-descriptor"].includes(kind))
      return null;
    const selected = descriptorSlice(data, kind, descriptorSlug);
    if (!selected) return null;
    data = selected;
  }
  return document(
    `${name} — ${label}`,
    path,
    blocks(
      rsheGuidance(subjectSlug),
      category === "by-keystage" &&
        textSection(
          getYearOrKeyStageDescriptionTitle(subjectSlug, slug),
          getYearOrKeyStageDescription(slug, tree.subsubject),
        ),
      curriculumSlice(data, category === "by-keystage" ? slug : undefined),
    ),
  );
}

export function markdownResponse(body: string | null): Response {
  return new Response(body ?? "Markdown page not found.\n", {
    status: body === null ? 404 : 200,
    headers: {
      "Content-Type":
        body === null
          ? "text/plain; charset=utf-8"
          : "text/markdown; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
