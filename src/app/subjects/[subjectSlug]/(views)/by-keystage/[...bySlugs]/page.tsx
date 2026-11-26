import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ByKeyStageSlugs } from "./layout";

import Modal from "@/components/molecules/Modal";
import DescriptorModalContent from "@/components/molecules/DescriptorModalContent";
import Year from "@/components/organisms/Year";
import { pageMetadata, pageTitle } from "@/config/cms";
import { getYearOrKeyStageDescriptionTitle } from "@/utils/data";
import { allContentByYearAndKeyStage } from "@/utils/store-helpers";
import { buildByKeystageUrl, decodeUrlComponents } from "@/utils/url";

// `bySlugs` is either a view (`/ks3`) or a modal deep link
// (`/ks3/content-descriptor/<slug>`). Only the views are prerendered — there
// are ~8,000 deep links — so `dynamicParams` stays true to render those on request.
export const dynamicParams = true;

export { byKeyStageStaticParams as generateStaticParams } from "@/utils/static-params";

type Params = Promise<{ subjectSlug: string; bySlugs: string[] }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { subjectSlug, bySlugs } = decodeUrlComponents(await params);
  const [keyStageSlug] = bySlugs as ByKeyStageSlugs;
  const data = await allContentByYearAndKeyStage(subjectSlug, keyStageSlug);
  return data
    ? pageMetadata(
        buildByKeystageUrl(subjectSlug, keyStageSlug),
        pageTitle(
          data.subSubject.name,
          getYearOrKeyStageDescriptionTitle(subjectSlug, keyStageSlug),
        ),
      )
    : {};
}

export default async function ByKeyStagePage({ params }: { params: Params }) {
  const { subjectSlug, bySlugs } = decodeUrlComponents(await params);
  const [keyStageSlug] = bySlugs as ByKeyStageSlugs;
  const data = await allContentByYearAndKeyStage(subjectSlug, keyStageSlug);

  if (!data) {
    notFound();
  }

  const baseUrl = buildByKeystageUrl(subjectSlug, keyStageSlug);

  return (
    <>
      <Modal baseUrl={baseUrl}>
        <DescriptorModalContent
          subSubject={data.subSubject}
          strands={data.strands}
          subStrands={data.subStrands}
          contentDescriptors={data.contentdescriptors}
          subContentDescriptors={data.subcontentdescriptors}
        />
      </Modal>
      <Year
        baseUrl={baseUrl}
        subjectSlug={subjectSlug}
        strands={data.strands}
        subStrands={data.subStrands}
        contentDescriptors={data.contentdescriptors}
        subContentDescriptors={data.subcontentdescriptors}
      />
    </>
  );
}
