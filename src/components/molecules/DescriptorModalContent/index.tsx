"use client";
import { useContext, useEffect, useRef } from "react";

import { track } from "@/analytics/track";
import { ModalContext } from "@/components/molecules/Modal";
import CdModal from "@/components/templates/CdModal";
import SubCdModal from "@/components/templates/SubCdModal";
import DescriptorModalNotFound from "@/components/molecules/DescriptorModalNotFound";
import { useMathHtml } from "@/context/MathHtml";
import { statementLabel } from "@/utils/descriptor";
import {
  resolveDescriptorModalData,
  type DescriptorModalSource,
} from "@/utils/modal";

// Pass the same array references the page gives `Year`/`ByStrand`: React
// serialises them once for both.
export default function DescriptorModalContent(source: DescriptorModalSource) {
  const { isOpen, pendingDescriptor, ksOrYearSlug, openerRef } =
    useContext(ModalContext);
  const mathHtml = useMathHtml();
  const data =
    isOpen && pendingDescriptor
      ? resolveDescriptorModalData(pendingDescriptor, source)
      : null;
  const shown =
    data?.cdType === "sub-content-descriptor"
      ? data.subContentDescriptor
      : data?.contentDescriptor;

  // Clicks are counted where they happen and set the opener, so this only
  // counts a page loaded with the descriptor open. It runs after the lookup,
  // so a link to a descriptor that doesn't exist isn't counted as a view.
  const countedSlugRef = useRef<string | null>(null);
  useEffect(() => {
    if (!shown || openerRef?.current || countedSlugRef.current === shown.slug) {
      return;
    }
    countedSlugRef.current = shown.slug;
    track("additional_information_opened", {
      content_descriptor_id: shown.slug,
      content_descriptor_title: statementLabel(shown, mathHtml),
      content_descriptor_type:
        data?.cdType === "content-descriptor"
          ? "content_descriptor"
          : "sub_content_descriptor",
      open_method: "direct_link",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown?.slug]);

  if (!isOpen || !pendingDescriptor) return null;
  if (!data) return <DescriptorModalNotFound />;

  if (data.cdType === "content-descriptor") {
    return (
      <CdModal
        contentDescriptor={data.contentDescriptor}
        subSubject={data.subSubject}
        strand={data.strand}
        subStrand={data.subStrand}
        ksOrYearSlug={ksOrYearSlug}
      />
    );
  }

  return (
    <SubCdModal
      subContentDescriptor={data.subContentDescriptor}
      contentDescriptor={data.contentDescriptor}
      subSubject={data.subSubject}
      strand={data.strand}
      subStrand={data.subStrand}
      ksOrYearSlug={ksOrYearSlug}
    />
  );
}
