/**
 * Integration Tests — Navigation & Cross-Page Concerns
 *
 * These tests exercise the integration between the two pages by rendering
 * each page and asserting that the navigation links create a coherent
 * two-page routing experience (without spinning up a real Next.js server).
 *
 * They also verify:
 *  - No API routes are accidentally included
 *  - No database calls are made during rendering
 *  - Page rendering is fast (< 100 ms per render)
 */

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HomePage from "@/app/page";
import PrivacyPolicyPage from "@/app/privacy-policy/page";

// ---------------------------------------------------------------------------
// Shared mock for next/link
// ---------------------------------------------------------------------------
jest.mock("next/link", () => {
  const MockLink = ({
    href,
    children,
    className,
    target,
    rel,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
    target?: string;
    rel?: string;
  }) => (
    <a href={href} className={className} target={target} rel={rel}>
      {children}
    </a>
  );
  MockLink.displayName = "MockLink";
  return MockLink;
});

// ---------------------------------------------------------------------------
// Integration: Landing page → Privacy Policy
// ---------------------------------------------------------------------------
describe("Navigation integration", () => {
  test("landing page CTA href matches privacy policy page route", () => {
    render(<HomePage />);
    const ctaLink = screen.getByRole("link", { name: /privacy policy/i });
    expect(ctaLink).toHaveAttribute("href", "/privacy-policy");
  });

  test("privacy policy page back link href matches landing page route", () => {
    render(<PrivacyPolicyPage />);
    const backLink = screen.getByRole("link", { name: /back to home/i });
    expect(backLink).toHaveAttribute("href", "/");
  });
});

// ---------------------------------------------------------------------------
// Integration: No API routes / database calls during render
// ---------------------------------------------------------------------------
describe("Static rendering — no network or DB calls", () => {
  test("HomePage renders without calling fetch", () => {
    const fetchSpy = jest.spyOn(global, "fetch");
    render(<HomePage />);
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  test("PrivacyPolicyPage renders without calling fetch", () => {
    const fetchSpy = jest.spyOn(global, "fetch");
    render(<PrivacyPolicyPage />);
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  test("HomePage renders without any XMLHttpRequest", () => {
    const xhrMock = jest.fn();
    const OriginalXHR = global.XMLHttpRequest;
    global.XMLHttpRequest = xhrMock as unknown as typeof XMLHttpRequest;
    render(<HomePage />);
    expect(xhrMock).not.toHaveBeenCalled();
    global.XMLHttpRequest = OriginalXHR;
  });

  test("PrivacyPolicyPage renders without any XMLHttpRequest", () => {
    const xhrMock = jest.fn();
    const OriginalXHR = global.XMLHttpRequest;
    global.XMLHttpRequest = xhrMock as unknown as typeof XMLHttpRequest;
    render(<PrivacyPolicyPage />);
    expect(xhrMock).not.toHaveBeenCalled();
    global.XMLHttpRequest = OriginalXHR;
  });
});

// ---------------------------------------------------------------------------
// Integration: Performance — render latency < 100 ms
// ---------------------------------------------------------------------------
describe("Render latency", () => {
  test("HomePage renders in under 100 ms", () => {
    const start = performance.now();
    render(<HomePage />);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(100);
  });

  test("PrivacyPolicyPage renders in under 100 ms", () => {
    const start = performance.now();
    render(<PrivacyPolicyPage />);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(100);
  });
});

// ---------------------------------------------------------------------------
// Integration: Both pages share consistent branding
// ---------------------------------------------------------------------------
describe("Consistent branding across pages", () => {
  test("privacy policy page mentions Briq Foundation (matches landing page brand)", () => {
    render(<PrivacyPolicyPage />);
    // Multiple occurrences are expected; just confirm at least one
    const brandItems = screen.getAllByText(/Briq Foundation/i);
    expect(brandItems.length).toBeGreaterThanOrEqual(1);
  });

  test("contact email is consistent: crmbriqfoundation@gmail.com", () => {
    render(<PrivacyPolicyPage />);
    const emailLinks = screen.getAllByRole("link", {
      name: /crmbriqfoundation@gmail\.com/i,
    });
    emailLinks.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "mailto:crmbriqfoundation@gmail.com"
      );
    });
  });
});

// ---------------------------------------------------------------------------
// Integration: External links open safely (target=_blank + rel=noopener)
// ---------------------------------------------------------------------------
describe("External link safety", () => {
  test("Meta WhatsApp Privacy Policy link has rel=noopener noreferrer", () => {
    render(<PrivacyPolicyPage />);
    // Find the external WhatsApp link without using getByRole to avoid
    // ambiguity with other "Privacy Policy" text on the page
    const allLinks = screen.getAllByRole("link");
    const externalLink = allLinks.find(
      (l) =>
        l.getAttribute("href")?.includes("whatsapp.com") &&
        l.getAttribute("target") === "_blank"
    );
    expect(externalLink).toBeDefined();
    expect(externalLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
