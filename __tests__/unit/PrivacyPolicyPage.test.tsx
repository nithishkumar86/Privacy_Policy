/**
 * Unit Tests — Privacy Policy Page (app/privacy-policy/page.tsx)
 *
 * Verifies:
 *  - All 14 required sections are present
 *  - Contact email crmbriqfoundation@gmail.com appears (at least once)
 *  - Back-to-home link is present
 *  - No login / signup / register elements
 *  - No form or input elements
 */

import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import PrivacyPolicyPage from "@/app/privacy-policy/page";

jest.mock("next/link", () => {
  const MockLink = ({
    href,
    children,
    className,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  );
  MockLink.displayName = "MockLink";
  return MockLink;
});

describe("PrivacyPolicyPage — Privacy Policy", () => {
  beforeEach(() => {
    render(<PrivacyPolicyPage />);
  });

  // -------------------------------------------------------------------
  // Page header
  // -------------------------------------------------------------------
  test("renders the main heading 'Privacy Policy'", () => {
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Privacy Policy");
  });

  test("renders Briq Foundation sub-heading", () => {
    const items = screen.getAllByText(/Briq Foundation/i);
    expect(items.length).toBeGreaterThanOrEqual(1);
  });

  test("renders a Last Updated date", () => {
    // At least one occurrence of "Last Updated"
    const items = screen.getAllByText(/Last Updated/i);
    expect(items.length).toBeGreaterThanOrEqual(1);
  });

  // -------------------------------------------------------------------
  // All 14 sections
  // -------------------------------------------------------------------
  const sections = [
    { number: 1, title: /1\.\s*Introduction/i },
    { number: 2, title: /2\.\s*Who We Are/i },
    { number: 3, title: /3\.\s*Information We Collect/i },
    { number: 4, title: /4\.\s*How We Collect Information/i },
    { number: 5, title: /5\.\s*How We Use Your Information/i },
    { number: 6, title: /6\.\s*Legal Basis for Processing/i },
    { number: 7, title: /7\.\s*WhatsApp Business Platform/i },
    { number: 8, title: /8\.\s*Data Sharing/i },
    { number: 9, title: /9\.\s*Data Retention/i },
    { number: 10, title: /10\.\s*Data Security/i },
    { number: 11, title: /11\.\s*Your Rights/i },
    { number: 12, title: /12\.\s*Children/i },
    { number: 13, title: /13\.\s*Changes to This Privacy Policy/i },
    { number: 14, title: /14\.\s*Contact Us/i },
  ];

  sections.forEach(({ number, title }) => {
    test(`renders section ${number} heading`, () => {
      const heading = screen.getByRole("heading", {
        name: title,
      });
      expect(heading).toBeInTheDocument();
    });
  });

  // -------------------------------------------------------------------
  // Contact email — must appear at least once
  // -------------------------------------------------------------------
  test("renders the contact email crmbriqfoundation@gmail.com", () => {
    const emailLinks = screen.getAllByRole("link", {
      name: /crmbriqfoundation@gmail\.com/i,
    });
    expect(emailLinks.length).toBeGreaterThanOrEqual(1);
  });

  test("contact email links use mailto: href", () => {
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

  // -------------------------------------------------------------------
  // Back-to-home link
  // -------------------------------------------------------------------
  test("renders a back-to-home navigation link pointing to /", () => {
    const backLink = screen.getByRole("link", { name: /back to home/i });
    expect(backLink).toBeInTheDocument();
    expect(backLink).toHaveAttribute("href", "/");
  });

  // -------------------------------------------------------------------
  // No auth elements
  // -------------------------------------------------------------------
  test("does NOT render login text", () => {
    expect(screen.queryByText(/\blogin\b/i)).toBeNull();
  });

  test("does NOT render signup text", () => {
    expect(screen.queryByText(/sign\s*up/i)).toBeNull();
  });

  test("does NOT render register text", () => {
    expect(screen.queryByText(/\bregister\b/i)).toBeNull();
  });

  // -------------------------------------------------------------------
  // No form elements
  // -------------------------------------------------------------------
  test("does NOT render any form elements", () => {
    expect(screen.queryByRole("form")).toBeNull();
  });

  test("does NOT render any input fields", () => {
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  // -------------------------------------------------------------------
  // Layout
  // -------------------------------------------------------------------
  test("renders a <main> element", () => {
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  // -------------------------------------------------------------------
  // Sub-sections of section 3
  // -------------------------------------------------------------------
  test("section 3 contains sub-section 3.1 Contact & Identity Information", () => {
    expect(
      screen.getByText(/3\.1.*Contact.*Identity Information/i)
    ).toBeInTheDocument();
  });

  test("section 3 contains sub-section 3.2 Property & Business Information", () => {
    expect(
      screen.getByText(/3\.2.*Property.*Business Information/i)
    ).toBeInTheDocument();
  });

  test("section 3 contains sub-section 3.3 Communication Data", () => {
    expect(screen.getByText(/3\.3.*Communication Data/i)).toBeInTheDocument();
  });

  test("section 3 contains sub-section 3.4 Appointment & Engagement Data", () => {
    expect(
      screen.getByText(/3\.4.*Appointment.*Engagement Data/i)
    ).toBeInTheDocument();
  });

  test("section 3 contains sub-section 3.5 Lead Qualification Data", () => {
    expect(
      screen.getByText(/3\.5.*Lead Qualification Data/i)
    ).toBeInTheDocument();
  });

  test("section 3 contains sub-section 3.6 Automated Interaction Data", () => {
    expect(
      screen.getByText(/3\.6.*Automated Interaction Data/i)
    ).toBeInTheDocument();
  });

  // -------------------------------------------------------------------
  // Key content checks
  // -------------------------------------------------------------------
  test("mentions WhatsApp Business Platform", () => {
    expect(document.body.textContent).toMatch(/WhatsApp Business Platform/i);
  });

  test("mentions AI Digital Tamizha as the technology provider", () => {
    expect(document.body.textContent).toMatch(/AI Digital Tamizha/i);
  });

  test("mentions DPDP Act (Digital Personal Data Protection Act)", () => {
    expect(document.body.textContent).toMatch(/Digital Personal Data Protection/i);
  });

  test("mentions data is NOT sold to third parties", () => {
    expect(document.body.textContent).toMatch(/we do not sell, trade, or rent/i);
  });

  test("opt-out section mentions replying STOP", () => {
    // STOP appears inside paragraph text — check the rendered document body
    expect(document.body.textContent).toContain("STOP");
  });
});
