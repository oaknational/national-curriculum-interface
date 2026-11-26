import type { ViewMode } from "./routeContext";

export type { ViewMode } from "./routeContext";

export type ContentDescriptorType =
  | "content_descriptor"
  | "sub_content_descriptor";

export type TabType =
  | "overview"
  | "key_stage"
  | "year_group"
  | "phase"
  | "strand";

/** The complete set of interaction events emitted by the curriculum UI. */
export type AnalyticsEvents = {
  view_mode_selected: {
    to_view_mode: ViewMode;
    link_text: string;
    /** Current pathname, added by the analytics gateway. */
    page_path?: string;
  };
  sub_strand_filter_selected: {
    filter_name: "sub_strand";
    filter_value: string;
    /** Parent subject slug, added by the analytics gateway. */
    subject?: string;
    /** Current pathname, added by the analytics gateway. */
    page_path?: string;
  };
  additional_information_opened: {
    content_descriptor_id: string;
    content_descriptor_title: string;
    content_descriptor_type: ContentDescriptorType;
    /** `direct_link`: the page was loaded with the descriptor open. */
    open_method: "click" | "direct_link";
    /** Parent subject slug, added by the analytics gateway. */
    subject?: string;
    /** Current pathname, added by the analytics gateway. */
    page_path?: string;
  };
  tab_selected: {
    tab_id: string;
    tab_text: string;
    tab_type: TabType;
    /** Current route's view mode, supplied by route context. */
    view_mode?: ViewMode;
    /** Current pathname, added by the analytics gateway. */
    page_path?: string;
  };
  navigation_selected: {
    navigation_area:
      | "browse_subjects_dropdown"
      | "mobile_subjects_panel"
      | "side_nav"
      | "subject_card"
      | "footer"
      | "breadcrumb";
    destination_sub_subject?: string;
    /** Added by the analytics gateway from the link URL. */
    link_type?: "anchor" | "external" | "internal";
    /** Internal destination pathname, added by the analytics gateway. */
    destination_page?: string;
    /** Whether the link points at the current page, added by the gateway. */
    is_current_page?: boolean;
    /** Parent subject of `destination_sub_subject`, added by the gateway. */
    destination_subject?: string;
    /** Parent subject slug, added by the analytics gateway. */
    subject?: string;
    link_text: string;
    link_url: string;
  };
  strand_selected: {
    strand_slug: string;
    link_text: string;
    link_url: string;
  };
  glossary_term_opened: {
    glossary_term: string;
    glossary_context: "page" | "descriptor_modal" | "glossary_modal";
  };
  glossary_page_selected: {
    link_area: "glossary_modal" | "overview";
    link_url: string;
  };
  external_link_selected: {
    link_area: "footer" | "page";
    link_text: string;
    /** Reduced to origin and path by the analytics gateway. */
    link_url: string;
  };
  subject_menu_opened: {
    menu: "desktop_dropdown" | "mobile_panel";
  };
  not_found_viewed: {
    not_found_variant: "page" | "descriptor_modal";
  };
  error_retry_selected: {
    digest?: string;
  };
};

export type AnalyticsEventName = keyof AnalyticsEvents;
