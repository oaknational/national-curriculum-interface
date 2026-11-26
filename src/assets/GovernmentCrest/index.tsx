import { OakLink } from "@oaknational/oak-components";

export default function GovernmentCrest() {
  return (
    <OakLink
      data-testid="government-crest"
      href="https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/crown-copyright/"
      style={{
        backgroundImage: "url(/assets/government-crest.svg)",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        backgroundSize: "134px 106px",
        display: "inline-flex",
        paddingTop: "118px",
      }}
    >
      © Crown copyright
    </OakLink>
  );
}
