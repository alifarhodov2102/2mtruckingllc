import type { Metadata } from "next";
import { LegalContact, LegalPage, Note } from "@/components/sections/Legal";

export const metadata: Metadata = { title: "Terms of Service", description: "The terms that govern your use of the 2M Trucking LLC website and services.", alternates: { canonical: "/terms-of-service/" } };

const sections: [string, React.ReactNode][] = [
  ["1. Acceptance of Terms", <p key="1">By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>],
  ["2. Services Description", <><p>2M TRUCKING LLC provides freight and logistics services throughout the United States. Our services include but are not limited to:</p><ul><li>Full Truckload (FTL) transportation</li><li>Less Than Truckload (LTL) shipping</li><li>Logistics and supply chain management</li><li>Expedited shipping services</li></ul></>],
  ["3. User Responsibilities", <><p>When using our services, you agree to:</p><ul><li>Provide accurate and complete information</li><li>Comply with all applicable laws and regulations</li><li>Not use our services for illegal or unauthorized purposes</li><li>Respect the intellectual property rights of others</li></ul></>],
  ["4. Service Availability", <p key="4">We strive to maintain continuous service availability, but we do not guarantee that our services will be uninterrupted or error-free. We reserve the right to modify, suspend, or discontinue any part of our services at any time.</p>],
  ["5. Pricing and Payment", <ul key="5"><li>All prices are subject to change without notice</li><li>Payment terms will be specified in individual service agreements</li><li>Late payments may incur additional fees</li></ul>],
  ["6. Limitation of Liability", <Note key="6"><strong>IMPORTANT:</strong> 2M TRUCKING LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business interruption, arising out of or in connection with your use of our services.</Note>],
  ["7. Insurance and Claims", <p key="7">All shipments are covered by our cargo insurance policy. Claims must be reported within 24 hours of delivery. Detailed claim procedures are available upon request.</p>],
  ["8. Intellectual Property", <p key="8">All content on this website, including text, graphics, logos, and images, is the property of 2M TRUCKING LLC and is protected by copyright and trademark laws.</p>],
  ["9. Governing Law", <p key="9">These terms shall be governed by and construed in accordance with the laws of the State of Ohio, without regard to its conflict of law provisions.</p>],
  ["10. Changes to Terms", <p key="10">We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on this website. Your continued use of our services constitutes acceptance of the modified terms.</p>],
  ["11. Dispute Resolution", <p key="11">Any disputes arising from these terms or your use of our services will be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.</p>],
  ["12. Severability", <p key="12">If any provision of these terms is found to be unenforceable, the remaining provisions will continue to be valid and enforceable.</p>],
];

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" text="The terms that govern your use of the 2M Trucking LLC website and services." updated="January 5, 2026">
      <p>These Terms of Service govern your use of the 2M TRUCKING LLC website and services. By accessing or using our services, you agree to be bound by these terms.</p>
      {sections.map(([h, body]) => (
        <section key={h}><h2>{h}</h2>{body}</section>
      ))}
      <h2>13. Contact Information</h2>
      <p>For questions about these Terms of Service, please contact us:</p>
      <LegalContact />
    </LegalPage>
  );
}
