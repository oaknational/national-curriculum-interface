import { OakLI, OakLink, OakUL } from "@oaknational/oak-components";

type NavBarProps = {
  openDropdown: "subjects" | null;
  onToggle: (key: "subjects") => void;
};

export function NavBar({ openDropdown, onToggle }: NavBarProps) {
  return (
    <OakUL
      $reset
      $display="flex"
      $alignItems="center"
      $height={"spacing-56"}
      $gap={["spacing-12", "spacing-12", "spacing-32"]}
    >
      <OakLI $listStyle="none">
        <OakLink
          element="button"
          type="button"
          isTrailingIcon={true}
          variant="secondary"
          $font="heading-7"
          onClick={() => onToggle("subjects")}
          aria-controls="top-nav-subjects-menu"
          aria-expanded={openDropdown === "subjects"}
          aria-haspopup="true"
          iconName={openDropdown === "subjects" ? "chevron-up" : "chevron-down"}
        >
          Browse subjects
        </OakLink>
      </OakLI>
    </OakUL>
  );
}
