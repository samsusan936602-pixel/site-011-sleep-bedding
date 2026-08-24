import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Privacy Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: August 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us, including your name, email address, shipping address, billing address, phone number, and payment information when you create an account, place an order, or contact customer service. We also automatically collect certain information when you visit the Site, including your IP address, browser type, device information, pages viewed, and browsing behavior through cookies and similar technologies.</p>

        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to: (a) process and fulfill your orders; (b) communicate with you about your orders, returns, and customer service requests; (c) send promotional emails and newsletters if you have opted in; (d) improve our Site, products, and services; (e) detect, prevent, and address fraud or other prohibited activity; and (f) comply with our legal obligations.</p>

        <h2>3. Cookies and Tracking Technologies</h2>
        <p>We use only necessary cookies required for the functioning of the Site, such as maintaining your shopping cart and user session. We do not use analytics, advertising, or cross-site tracking cookies. For more details, please see our <a href="/cookie-policy" className="text-[var(--accent)] hover:underline">Cookie Policy</a>.</p>

        <h2>4. Third-Party Processors</h2>
        <p>We share your information with trusted third-party service providers who help us operate our business, including payment processors (Stripe, PayPal), shipping carriers (USPS, UPS, FedEx), email service providers, and hosting providers. These processors are contractually bound to protect your information and may only use it for the purposes for which we have engaged them. We do not sell your personal information to any third party.</p>

        <h2>5. Data Security and PCI DSS Compliance</h2>
        <p>We implement reasonable technical and organizational measures to protect your personal information, including encryption in transit (TLS) and at rest. Payment card information is processed exclusively through PCI DSS-compliant payment processors. We do not store full credit card numbers on our servers. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>

        <h2>6. Data Retention</h2>
        <p>We retain your personal information for as long as your account is active and for a reasonable period thereafter to comply with our legal obligations, resolve disputes, and enforce our agreements. Order information is typically retained for seven (7) years for tax and accounting purposes. You may request deletion of your account and associated data, subject to our legal retention obligations.</p>

        <h2>7. Data Breach Notification</h2>
        <p>In the event of a data breach that poses a risk to your rights and freedoms, we will notify affected users within seventy-two (72) hours of becoming aware of the breach, in accordance with applicable notification laws. Notifications will include the nature of the breach, the types of data involved, the steps we are taking to mitigate harm, and recommended actions you can take to protect yourself.</p>

        <h2>8. Your Rights</h2>
        <p>Depending on your jurisdiction, you may have the following rights regarding your personal information: (a) <strong>Access</strong> — request a copy of the personal information we hold about you; (b) <strong>Delete</strong> — request that we delete your personal information; (c) <strong>Correct</strong> — request that we correct inaccurate or incomplete information; (d) <strong>Opt-Out</strong> — opt out of the sale or sharing of your personal information and limit the use of your sensitive personal information. To exercise any of these rights, contact us at {siteConfig.email}.</p>

        <h2>9. California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA)</h2>
        <p>Residents of California have additional rights under the CCPA and CPRA, including the right to know what personal information is collected about them, the right to delete their personal information, the right to correct inaccurate information, the right to opt out of the sale or sharing of their personal information, and the right not to receive discriminatory treatment for exercising these rights. &quot;Sale&quot; under the CCPA is broadly defined and includes the exchange of personal information for monetary or other valuable consideration. Nocturne does not sell personal information as defined by the CCPA.</p>

        <h2 id="ccpa">10. Do Not Sell My Personal Information</h2>
        <p>Nocturne does not sell your personal information to third parties for monetary or other valuable consideration. Because we do not sell your personal information, there is no need to exercise the opt-out right under the CCPA. However, if our practices change, we will provide a clear and conspicuous &quot;Do Not Sell My Personal Information&quot; link on the Site and honor all opt-out requests. To submit an opt-out request or ask questions about our data practices, email us at {siteConfig.email}.</p>

        <h2>11. Do Not Track Signals</h2>
        <p>Some browsers offer a &quot;Do Not Track&quot; (DNT) signal. Because there is currently no industry consensus on how to interpret DNT signals, we do not currently respond to them. We use only necessary cookies and do not engage in cross-site tracking. If industry standards for DNT emerge, we will update our practices accordingly.</p>

        <h2>12. Children&apos;s Online Privacy Protection Act (COPPA)</h2>
        <p>The Site is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal information, please contact us at {siteConfig.email} and we will promptly delete such information in accordance with COPPA requirements.</p>

        <h2>13. CAN-SPAM Act Compliance</h2>
        <p>We comply with the CAN-SPAM Act in our email communications. If you receive promotional emails from us, each email will include a clear and conspicuous unsubscribe link. We honor unsubscribe requests within ten (10) business days. You may also opt out of promotional emails by contacting us at {siteConfig.email}. Transactional emails related to your orders are not promotional and cannot be unsubscribed from.</p>

        <h2>14. Third-Party Cookies</h2>
        <p>We do not allow third-party cookies on our Site. Our payment processors may set their own cookies during the checkout process, but these are governed by their respective privacy policies. We encourage you to review the privacy policies of our payment partners.</p>

        <h2>15. Information Sharing</h2>
        <p>We may disclose your personal information when required by law, court order, or government regulation; to protect our rights, property, or safety; or to enforce our Terms of Service. We do not share your information for advertising purposes.</p>

        <h2>16. International Users</h2>
        <p>The Site is intended for users located within the United States. We ship only to U.S. addresses and do not process international orders. If you are accessing the Site from outside the United States, please be aware that your information will be transferred to and processed in the United States.</p>

        <h2>17. Do Not Sell or Share Under CPRA</h2>
        <p>Under the CPRA, &quot;sharing&quot; is defined broadly and includes making personal information available to third parties for cross-context behavioral advertising. Nocturne does not engage in cross-context behavioral advertising and does not share your personal information for such purposes.</p>

        <h2>18. Sale of Personal Information Definition</h2>
        <p>Under the CCPA, &quot;sale&quot; is defined as the exchange of personal information for monetary or other valuable consideration. Nocturne does not sell personal information as defined by the CCPA. We do not exchange, rent, or barter your personal information to any third party for value of any kind. If our practices change in the future, we will provide a clear &quot;Do Not Sell My Personal Information&quot; link on the Site and honor all opt-out requests promptly.</p>

        <h2>19. Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy from time to time. We will post the updated policy on this page with a revised &quot;Last updated&quot; date. If we make material changes, we will provide a prominent notice on the Site. Your continued use of the Site after changes are posted constitutes acceptance of the updated policy.</p>

        <h2>19. Contact Us</h2>
        <p>If you have questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact us:</p>
        <p>Email: {siteConfig.email}<br />Phone: {siteConfig.phone}<br />Mail: {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
      </div>
      <div className="mt-12 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-muted)]">
        <p>{siteConfig.legal.companyName}<br />
        {siteConfig.address.street}<br />
        {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />
        {siteConfig.email} | {siteConfig.phone}</p>
      </div>
    </div>
  );
}
