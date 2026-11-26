import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ByStrandSlugs } from "./layout";

import Modal from "@/components/molecules/Modal";
import DescriptorModalContent from "@/components/molecules/DescriptorModalContent";
import { ByStrand } from "@/components/organisms/ByStrand";
import { pageMetadata, pageTitle } from "@/config/cms";
import { isGroupedByPhase } from "@/utils/phase";
import { allContentByStrand } from "@/utils/store-helpers";
import { buildByStrandUrl, decodeUrlComponents } from "@/utils/url";

// `bySlugs` is either a view (`/number`) or a modal deep link
// (`/number/content-descriptor/<slug>`). Only the views are prerendered — there
// are ~8,000 deep links — so `dynamicParams` stays true to render those on request.
export const dynamicParams = true;

export { byStrandStaticParams as generateStaticParams } from "@/utils/static-params";

type Params = Promise<{ subjectSlug: string; bySlugs: string[] }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { subjectSlug, bySlugs } = decodeUrlComponents(await params);
  const [strandSlug] = bySlugs as ByStrandSlugs;
  const data = await allContentByStrand(subjectSlug, strandSlug);
  return data
    ? pageMetadata(
        buildByStrandUrl(subjectSlug, strandSlug),
        pageTitle(data.subSubject.name, data.strand.name),
      )
    : {};
}

export default async function ByStrandPage({ params }: { params: Params }) {
  const { subjectSlug, bySlugs } = decodeUrlComponents(await params);
  const [strandSlug] = bySlugs as ByStrandSlugs;
  const data = await allContentByStrand(subjectSlug, strandSlug);

  if (!data) {
    notFound();
  }

  const baseUrl = buildByStrandUrl(subjectSlug, strandSlug);

  return (
    <>
      <Modal baseUrl={baseUrl}>
        <DescriptorModalContent
          subSubject={data.subSubject}
          strands={[data.strand]}
          subStrands={data.subStrands}
          contentDescriptors={data.contentdescriptors}
          subContentDescriptors={data.subcontentdescriptors}
        />
      </Modal>
      <ByStrand
        baseUrl={`/subjects/${subjectSlug}/by-strand/${strandSlug}`}
        subjectSlug={subjectSlug}
        groupByPhase={isGroupedByPhase(subjectSlug)}
        strand={data.strand}
        subStrands={data.subStrands}
        contentDescriptors={data.contentdescriptors}
        subContentDescriptors={data.subcontentdescriptors}
      />
    </>
  );
}
