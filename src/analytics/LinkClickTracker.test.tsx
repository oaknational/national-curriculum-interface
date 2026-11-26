import { fireEvent, render, screen } from "@testing-library/react";
import Link from "next/link";
import { afterEach, describe, expect, test, vi } from "vitest";

import { LinkClickTracker } from "./LinkClickTracker";

const trackMock = vi.hoisted(() => vi.fn());

vi.mock("./track", () => ({ track: trackMock }));

function renderPage() {
  return render(
    <>
      <LinkClickTracker />
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link>
      </nav>
      <main>
        <Link href="/subjects/computing/by-keystage/overview">Computing</Link>
        <a href="https://www.gov.uk/rshe">Read the RSHE guidance</a>
        <a href="mailto:someone@example.com">someone@example.com</a>
      </main>
      <footer>
        <Link href="/cookie-policy">Cookies</Link>
        <a href="https://www.nationalarchives.gov.uk/ogl/">
          Open Government Licence
        </a>
      </footer>
    </>,
  );
}

describe("LinkClickTracker", () => {
  afterEach(() => {
    trackMock.mockClear();
  });

  test("reports breadcrumb and footer links as navigation", () => {
    renderPage();

    fireEvent.click(screen.getByRole("link", { name: "Home" }));
    fireEvent.click(screen.getByRole("link", { name: "Cookies" }));

    expect(trackMock.mock.calls).toEqual([
      [
        "navigation_selected",
        { navigation_area: "breadcrumb", link_text: "Home", link_url: "/" },
      ],
      [
        "navigation_selected",
        {
          navigation_area: "footer",
          link_text: "Cookies",
          link_url: "/cookie-policy",
        },
      ],
    ]);
  });

  test("reports outbound links with where they sit", () => {
    renderPage();

    fireEvent.click(
      screen.getByRole("link", { name: "Read the RSHE guidance" }),
    );
    fireEvent.click(
      screen.getByRole("link", { name: "Open Government Licence" }),
    );

    expect(trackMock.mock.calls).toEqual([
      [
        "external_link_selected",
        {
          link_area: "page",
          link_text: "Read the RSHE guidance",
          link_url: "https://www.gov.uk/rshe",
        },
      ],
      [
        "external_link_selected",
        {
          link_area: "footer",
          link_text: "Open Government Licence",
          link_url: "https://www.nationalarchives.gov.uk/ogl/",
        },
      ],
    ]);
  });

  test("never sends an email address as link text", () => {
    renderPage();

    fireEvent.click(screen.getByRole("link", { name: "someone@example.com" }));

    expect(trackMock).toHaveBeenCalledExactlyOnceWith(
      "external_link_selected",
      expect.objectContaining({ link_text: "" }),
    );
  });

  test("leaves other internal links to their own components", () => {
    renderPage();

    fireEvent.click(screen.getByRole("link", { name: "Computing" }));

    expect(trackMock).not.toHaveBeenCalled();
  });
});
