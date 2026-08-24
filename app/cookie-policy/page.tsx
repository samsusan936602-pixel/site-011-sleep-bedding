import { siteConfig } from "@/config/site";

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Cookie Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: August 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. What Are Cookies</h2>
        <p>Cookies are small text files placed on your device when you visit a website. They allow the website to remember your actions and preferences over a period of time. This Cookie Policy explains how Nocturne uses cookies on the Site and your choices regarding them. This policy should be read alongside our <a href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</a>.</p>

        <h2>2. Types of Cookies We Use</h2>
        <p>Nocturne uses only strictly necessary cookies. We do not use analytics, advertising, tracking, or third-party cookies (except as noted in Section 5). The table below describes the cookies we set:</p>
        <table>
          <thead>
            <tr>
              <th>Cookie Name</th>
              <th>Purpose</th>
              <th>Duration</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>nocturne_cart</td>
              <td>Stores items in your shopping cart</td>
              <td>30 days</td>
              <td>Necessary</td>
            </tr>
            <tr>
              <td>nocturne_session</td>
              <td>Maintains your logged-in session</td>
              <td>Session (expires on close)</td>
              <td>Necessary</td>
            </tr>
            <tr>
              <td>nocturne_csrf</td>
              <td>Prevents cross-site request forgery</td>
              <td>Session</td>
              <td>Necessary</td>
            </tr>
          </tbody>
        </table>

        <h2>3. Necessary Cookies Only</h2>
        <p>All cookies used by Nocturne are strictly necessary for the functioning of the Site. Without these cookies, core features such as the shopping cart, user login, and secure checkout cannot operate. We do not require your consent for these cookies as they are essential, but we provide transparency about their use through this policy.</p>

        <h2>4. Browser Controls</h2>
        <p>You can control or delete cookies through your browser settings. Most browsers allow you to: (a) accept or reject all cookies; (b) accept only first-party cookies; (c) delete existing cookies; (d) block cookies from specific sites; and (e) clear all cookies when you close the browser. Disabling necessary cookies will prevent you from using core Site functionality such as adding items to your cart or completing checkout. Instructions for managing cookies in popular browsers: <a href="https://support.google.com/chrome/answer/95647" className="text-[var(--accent)] hover:underline">Chrome</a>, <a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-[var(--accent)] hover:underline">Firefox</a>, <a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="text-[var(--accent)] hover:underline">Safari</a>.</p>

        <h2>5. Third-Party Cookies</h2>
        <p>Nocturne does not set third-party cookies on the Site. During the checkout process, our payment processor (Stripe or PayPal) may set its own cookies on their domains. These cookies are governed by the respective privacy policies of those services. We do not control and are not responsible for third-party cookies set by payment processors.</p>

        <h2>6. No Analytics or Tracking</h2>
        <p>We do not use Google Analytics, Facebook Pixel, or any other analytics or advertising cookie on the Site. We do not engage in cross-site behavioral advertising. Our commitment is to minimize data collection and respect your privacy.</p>

        <h2>7. CCPA Reference</h2>
        <p>Under the California Consumer Privacy Act (CCPA), cookies may constitute personal information. Because we use only necessary cookies and do not sell or share personal information, no opt-out is required. For more information about your California privacy rights, see the &quot;Do Not Sell My Personal Information&quot; section of our <a href="/privacy#ccpa" className="text-[var(--accent)] hover:underline">Privacy Policy</a>.</p>

        <h2>8. Changes to This Cookie Policy</h2>
        <p>We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. We will post the updated policy on this page with a revised &quot;Last updated&quot; date. If we add non-essential cookies in the future, we will obtain your consent prior to setting them.</p>

        <h2>9. Contact Us</h2>
        <p>If you have questions about our use of cookies, please contact us:</p>
        <p>Email: {siteConfig.email}<br />Phone: {siteConfig.phone}</p>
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
