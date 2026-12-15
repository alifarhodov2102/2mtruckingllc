import type { Metadata } from "next";
import { LegalContact, LegalPage, Note } from "@/components/sections/Legal";

export const metadata: Metadata = { title: "Privacy Policy", description: "How 2M Trucking LLC collects, uses and protects your information.", alternates: { canonical: "/privacy/" } };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" text="How 2M Trucking LLC collects, uses and protects your information." updated="December 15, 2026">
      <p>2M TRUCKING LLC is committed to protecting your privacy. This policy explains what information we collect, how we use it, and your choices.</p>
      <h2>1. What We Collect</h2>
      <ul>
        <li>Name, email address, and phone number — when you contact us through our form</li>
        <li>Driver application details you choose to provide (contact info, location, CDL class, experience, endorsements and, for owner operators, truck details)</li>
        <li>Technical data like browser type and IP address (via cookies or analytics)</li>
      </ul>
      <Note>Our online forms never ask for your Social Security number, driver’s license number or bank details. Please don’t include them in a message.</Note>
      <h2>2. How We Use It</h2>
      <ul>
        <li>To respond to your inquiry or request</li>
        <li>To review driver applications and contact applicants</li>
        <li>To improve our website experience through analytics</li>
        <li>To occasionally notify you of services, only if you opted in</li>
      </ul>
      <p>Form submissions are delivered to our internal team through a secure messaging service (Telegram) so we can respond quickly. Access is limited to 2M Trucking staff who handle dispatch and recruiting.</p>
      <h2>3. RingCentral Integration</h2>
      <p>Our service uses RingCentral’s APIs to facilitate communication. When you connect your RingCentral account, we may access and use data such as:</p>
      <ul>
        <li>Your RingCentral account information</li>
        <li>Call and message metadata (not message content)</li>
        <li>Contact and directory information</li>
      </ul>
      <p>We access only the data necessary for service functionality. This data is not shared with third parties except as required to operate the service.</p>
      <h2>4. Data Sharing</h2>
      <p>We do not sell or share your personal data with third parties. We may use third-party services (like Google Maps or analytics) that collect limited, anonymized data.</p>
      <h2>5. Your Rights</h2>
      <p>You have the right to request access, correction, or deletion of your personal data at any time by contacting us using the information below.</p>
      <h2>6. Security</h2>
      <p>We implement reasonable security measures (such as SSL and limited access) to protect your information. However, no online transmission is 100% secure.</p>
      <h2>7. Contact</h2>
      <p>If you have any questions about this policy or want to manage your data, please contact us:</p>
      <LegalContact />
    </LegalPage>
  );
}
