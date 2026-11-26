export const routes = {
  home: "/",
  subjectDetail: (subject: string) => `/subjects/${subject}`,
  byKeystage: (subject: string, tab = "overview") =>
    `/subjects/${subject}/by-keystage/${tab}`,
  byKeystageRedirect: (subject: string) => `/subjects/${subject}/by-keystage`,
  byStrand: (subject: string, strand = "overview") =>
    `/subjects/${subject}/by-strand/${strand}`,
  byStrandRedirect: (subject: string) => `/subjects/${subject}/by-strand`,
  byKeystageDescriptor: (
    subject: string,
    tab: string,
    descriptor: string,
    cdType = "content-descriptor",
  ) => `/subjects/${subject}/by-keystage/${tab}/${cdType}/${descriptor}`,
  byStrandDescriptor: (
    subject: string,
    strand: string,
    descriptor: string,
    cdType = "content-descriptor",
  ) => `/subjects/${subject}/by-strand/${strand}/${cdType}/${descriptor}`,
};
