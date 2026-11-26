import {
  ContentDescriptor,
  Strand,
  SubContentDescriptor,
  SubStrand,
  SubSubject,
} from "@/schemas";

export type DescriptorModalData =
  | {
      cdType: "content-descriptor";
      contentDescriptor: ContentDescriptor;
      subSubject: SubSubject;
      strand: Strand;
      subStrand: SubStrand;
    }
  | {
      cdType: "sub-content-descriptor";
      subContentDescriptor: SubContentDescriptor;
      contentDescriptor: ContentDescriptor;
      subSubject: SubSubject;
      strand: Strand;
      subStrand: SubStrand;
    };

export type DescriptorModalSource = {
  subSubject: SubSubject;
  strands: Strand[];
  subStrands: SubStrand[];
  contentDescriptors: ContentDescriptor[];
  subContentDescriptors: SubContentDescriptor[];
};

function locate(
  contentDescriptor: ContentDescriptor,
  {
    strands,
    subStrands,
  }: Pick<DescriptorModalSource, "strands" | "subStrands">,
) {
  const subStrand = subStrands.find(
    (candidate) => candidate._id === contentDescriptor._subStrandId,
  );
  if (!subStrand) return null;

  const strand = strands.find(
    (candidate) => candidate._id === subStrand._strandId,
  );
  if (!strand) return null;

  return { strand, subStrand };
}

export function resolveDescriptorModalData(
  descriptor: {
    cdType: "content-descriptor" | "sub-content-descriptor";
    slug: string;
  },
  source: DescriptorModalSource,
): DescriptorModalData | null {
  const { subSubject, contentDescriptors, subContentDescriptors } = source;

  if (descriptor.cdType === "content-descriptor") {
    const contentDescriptor = contentDescriptors.find(
      (candidate) => candidate.slug === descriptor.slug,
    );
    if (!contentDescriptor) return null;

    const located = locate(contentDescriptor, source);
    if (!located) return null;

    return {
      cdType: "content-descriptor",
      contentDescriptor,
      subSubject,
      ...located,
    };
  }

  const subContentDescriptor = subContentDescriptors.find(
    (candidate) => candidate.slug === descriptor.slug,
  );
  if (!subContentDescriptor) return null;

  const contentDescriptor = contentDescriptors.find(
    (candidate) => candidate._id === subContentDescriptor._contentDescriptorId,
  );
  if (!contentDescriptor) return null;

  const located = locate(contentDescriptor, source);
  if (!located) return null;

  return {
    cdType: "sub-content-descriptor",
    subContentDescriptor,
    contentDescriptor,
    subSubject,
    ...located,
  };
}
