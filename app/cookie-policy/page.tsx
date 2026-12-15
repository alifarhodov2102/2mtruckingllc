import type { Metadata } from "next";
import { LegalContact, LegalPage } from "@/components/sections/Legal";

export const metadata: Metadata = { title: "Cookie Policy", description: "How 2M Trucking LLC uses cookies and similar technologies.", alternates: { canonical: "/cookie-policy/" } };

export default function CookiePage() {
  return (
    <LegalPage title="Cookie Policy" text="How 2M Trucking LLC uses cookies and similar technologies." updated="January 5, 2026">
      <p>This Cookie Policy explains how 2M TRUCKING LLC uses cookies and similar technologies when you visit our website.</p>
      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and analyzing how you use our site.</p>
      <h2>Types of Cookies We Use</h2>
      <h3>Essential cookies</h3>
      <p>These cookies are necessary for the website to function properly. They enable basic features like page navigation and access to secure areas. The website cannot function properly without these cookies.</p>
      <ul><li>Session management</li><li>Security features</li><li>Load balancing</li></ul>
      <h3>Analytics cookies</h3>
      <p>These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.</p>
      <ul><li>Google Analytics</li><li>Page view tracking</li><li>User behavior analysis</li></ul>
      <h3>Marketing cookies</h3>
      <p>These cookies are used to track visitors across websites to display relevant advertisements and measure campaign effectiveness.</p>
      <ul><li>Social media integration</li><li>Retargeting campaigns</li><li>Conversion tracking</li></ul>
      <h2>Managing Your Cookie Preferences</h2>
      <p>You can control and manage cookies in several ways:</p>
      <ul>
        <li><strong>Browser Settings:</strong> Most browsers allow you to refuse or accept cookies</li>
        <li><strong>Delete Cookies:</strong> You can delete cookies that have already been set</li>
      </ul>
      <h2>Third-Party Cookies</h2>
      <p>We may use third-party services that set their own cookies:</p>
      <ul>
        <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
        <li><strong>Google Maps:</strong> For the embedded map on our contact page</li>
        <li><strong>RingCentral:</strong> For communication services integration</li>
      </ul>
      <h2>Contact Information</h2>
      <p>For questions about this Cookie Policy, please contact us:</p>
      <LegalContact />
    </LegalPage>
  );
}
