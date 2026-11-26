"use client";

import { useEffect } from "react";

import { track } from "./track";

/** Text that could carry an address or a URL's query string. */
const looksPersonal = (text: string) => /@|:\/\//.test(text);

function onLinkClick(event: MouseEvent) {
  const link =
    event.target instanceof Element
      ? event.target.closest<HTMLAnchorElement>("a[href]")
      : null;
  if (!link) return;

  const href = link.getAttribute("href") ?? "";
  const text = link.textContent?.trim() ?? "";
  const inFooter = !!link.closest("footer");

  if (link.origin !== window.location.origin) {
    track("external_link_selected", {
      link_area: inFooter ? "footer" : "page",
      link_text: looksPersonal(text) ? "" : text,
      link_url: href,
    });
    return;
  }

  const area = link.closest('nav[aria-label="Breadcrumb"]')
    ? "breadcrumb"
    : inFooter
      ? "footer"
      : null;
  if (area) {
    track("navigation_selected", {
      navigation_area: area,
      link_text: text,
      link_url: href,
    });
  }
}

/**
 * Reports outbound links anywhere, and breadcrumb and footer links, which
 * are rendered by components that take no click handler. Other internal
 * links are tracked by their own components.
 */
export function LinkClickTracker() {
  useEffect(() => {
    document.addEventListener("click", onLinkClick);
    return () => document.removeEventListener("click", onLinkClick);
  }, []);

  return null;
}
