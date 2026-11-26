import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { setSubjectMap } from "./subjectMap";
import { captureException, track } from "./track";

const mocks = vi.hoisted(() => ({
  capture: vi.fn(),
  captureException: vi.fn(),
  loaded: true,
}));

vi.mock("posthog-js", () => ({
  default: {
    capture: mocks.capture,
    captureException: mocks.captureException,
    get __loaded() {
      return mocks.loaded;
    },
  },
}));

describe("track", () => {
  beforeEach(() => {
    history.replaceState(null, "", "/");
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
    mocks.loaded = true;
  });

  test("captures a typed event with its exact properties when PostHog is ready", () => {
    track("view_mode_selected", {
      to_view_mode: "by_strand",
      link_text: "View by strand",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "view_mode_selected",
      {
        to_view_mode: "by_strand",
        link_text: "View by strand",
      },
    );
  });

  test("captures a navigation selection with its exact properties", () => {
    history.replaceState(null, "", "/subjects/computing/by-strand/programming");

    track("navigation_selected", {
      navigation_area: "subject_card",
      destination_sub_subject: "mathematics",
      link_text: "Mathematics",
      link_url: "/subjects/mathematics/by-keystage/overview",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "navigation_selected",
      {
        navigation_area: "subject_card",
        destination_sub_subject: "mathematics",
        link_text: "Mathematics",
        link_url: "/subjects/mathematics/by-keystage/overview",
        link_type: "internal",
        destination_page: "/subjects/mathematics/by-keystage/overview",
        is_current_page: false,
      },
    );
  });

  test("adds the destination's parent subject only when it is known", () => {
    setSubjectMap(new Map([["reading", "english"]]));
    try {
      track("navigation_selected", {
        navigation_area: "subject_card",
        destination_sub_subject: "reading",
        link_text: "Reading",
        link_url: "/subjects/reading/by-keystage/overview",
      });

      expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
        "navigation_selected",
        expect.objectContaining({ destination_subject: "english" }),
      );
    } finally {
      setSubjectMap(new Map());
    }
  });

  test("captures a browse-subjects dropdown navigation selection", () => {
    track("navigation_selected", {
      navigation_area: "browse_subjects_dropdown",
      destination_sub_subject: "mathematics",
      link_text: "Mathematics",
      link_url: "/subjects/mathematics/by-keystage/overview",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "navigation_selected",
      {
        navigation_area: "browse_subjects_dropdown",
        destination_sub_subject: "mathematics",
        link_text: "Mathematics",
        link_url: "/subjects/mathematics/by-keystage/overview",
        link_type: "internal",
        destination_page: "/subjects/mathematics/by-keystage/overview",
        is_current_page: false,
      },
    );
  });

  test("classifies fragment navigation without a destination page", () => {
    track("navigation_selected", {
      navigation_area: "side_nav",
      link_text: "Programming",
      link_url: "#programming",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "navigation_selected",
      {
        navigation_area: "side_nav",
        link_text: "Programming",
        link_url: "#programming",
        link_type: "anchor",
      },
    );
  });

  test("classifies external navigation without a destination page", () => {
    track("navigation_selected", {
      navigation_area: "footer",
      link_text: "GOV.UK",
      link_url: "https://www.gov.uk/",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "navigation_selected",
      {
        navigation_area: "footer",
        link_text: "GOV.UK",
        link_url: "https://www.gov.uk/",
        link_type: "external",
      },
    );
  });

  test("enriches strand selections with destination link properties", () => {
    track("strand_selected", {
      strand_slug: "programming",
      link_text: "Programming",
      link_url: "/subjects/computing/by-strand/programming",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith("strand_selected", {
      strand_slug: "programming",
      link_text: "Programming",
      link_url: "/subjects/computing/by-strand/programming",
      link_type: "internal",
      destination_page: "/subjects/computing/by-strand/programming",
      is_current_page: false,
    });
  });

  test("captures sub-strand filter selections without route context", () => {
    history.replaceState(null, "", "/subjects/computing/by-strand/overview");

    track("sub_strand_filter_selected", {
      filter_name: "sub_strand",
      filter_value: "algorithms",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "sub_strand_filter_selected",
      {
        filter_name: "sub_strand",
        filter_value: "algorithms",
      },
    );
  });

  test("captures additional information without route context", () => {
    history.replaceState(
      null,
      "",
      "/subjects/computing/by-strand/programming?subStrand=algorithms",
    );

    track("additional_information_opened", {
      content_descriptor_id: "1A-01",
      content_descriptor_title: "Use abstraction",
      content_descriptor_type: "content_descriptor",
      open_method: "click",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "additional_information_opened",
      {
        content_descriptor_id: "1A-01",
        content_descriptor_title: "Use abstraction",
        content_descriptor_type: "content_descriptor",
        open_method: "click",
      },
    );
  });

  test("captures tab selections without route context", () => {
    history.replaceState(null, "", "/subjects/computing/by-strand/programming");

    track("tab_selected", {
      tab_id: "programming",
      tab_text: "Programming",
      tab_type: "strand",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith("tab_selected", {
      tab_id: "programming",
      tab_text: "Programming",
      tab_type: "strand",
    });
  });

  test("reduces external links to origin and path", () => {
    track("external_link_selected", {
      link_area: "page",
      link_text: "Guidance",
      link_url: "https://www.gov.uk/guidance/rshe?token=secret#part",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "external_link_selected",
      {
        link_area: "page",
        link_text: "Guidance",
        link_url: "https://www.gov.uk/guidance/rshe",
        link_type: "external",
      },
    );
  });

  test("never sends the address of a mailto link", () => {
    track("external_link_selected", {
      link_area: "page",
      link_text: "",
      link_url: "mailto:someone@example.com?subject=Hello",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith(
      "external_link_selected",
      expect.objectContaining({ link_url: "mailto:" }),
    );
  });

  test("keeps the event but drops its link URL when malformed", () => {
    track("strand_selected", {
      strand_slug: "broken",
      link_text: "Broken",
      link_url: "http://[broken?token=secret",
    });

    expect(mocks.capture).toHaveBeenCalledExactlyOnceWith("strand_selected", {
      strand_slug: "broken",
      link_text: "Broken",
      link_url: "",
    });
  });

  test("does nothing when the PostHog client is not loaded", () => {
    track("tab_selected", {
      tab_id: "ks3",
      tab_text: "Key stage 3",
      tab_type: "key_stage",
    });

    expect(mocks.capture).toHaveBeenCalledOnce();
    mocks.capture.mockClear();
    mocks.loaded = false;
    track("sub_strand_filter_selected", {
      filter_name: "sub_strand",
      filter_value: "algorithms",
    });

    expect(mocks.capture).not.toHaveBeenCalled();
  });

  test("captures an unexpected handled exception when PostHog is ready", () => {
    const error = new Error("DOCX export failed");

    captureException(error, { operation: "download-docx" });

    expect(mocks.captureException).toHaveBeenCalledExactlyOnceWith(error, {
      operation: "download-docx",
    });
  });

  test("does not capture an exception when PostHog is not loaded", () => {
    mocks.loaded = false;

    captureException(new Error("ignored"));

    expect(mocks.captureException).not.toHaveBeenCalled();
  });

  test("swallows PostHog capture failures", () => {
    mocks.captureException.mockImplementationOnce(() => {
      throw new Error("PostHog unavailable");
    });

    expect(() =>
      captureException(new Error("application error")),
    ).not.toThrow();
  });
});
