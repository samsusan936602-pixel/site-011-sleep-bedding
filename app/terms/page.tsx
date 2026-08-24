import { siteConfig } from "@/config/site";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Terms of Service</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: August 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using the Nocturne website located at {siteConfig.url} (the &quot;Site&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not access or use the Site. These Terms constitute a legally binding agreement between you and {siteConfig.legal.companyName} (&quot;Nocturne,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;).</p>

        <h2>2. Modifications to Terms</h2>
        <p>We reserve the right to modify these Terms at any time. We will post the updated Terms on this page with a revised &quot;Last updated&quot; date. Your continued use of the Site after any changes constitutes acceptance of the new Terms. It is your responsibility to review these Terms periodically.</p>

        <h2>3. Eligibility and User Accounts</h2>
        <p>You must be at least 18 years of age to create an account or make a purchase on the Site. By creating an account, you represent and warrant that you are 18 or older and that the information you provide is accurate and complete. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately at {siteConfig.email} if you suspect any unauthorized use of your account.</p>

        <h2>4. Acceptable Use and User Conduct</h2>
        <p>You agree not to: (a) use the Site for any unlawful purpose; (b) interfere with or disrupt the Site or servers; (c) attempt to gain unauthorized access to any portion of the Site; (d) use automated scripts, bots, or scrapers to extract data without our prior written consent; (e) post or transmit any content that is defamatory, obscene, infringing, or otherwise objectionable; (f) impersonate another person or entity; (g) engage in fraudulent activity, including using stolen credit cards or false billing information; or (h) resell products purchased from the Site in a manner that implies an affiliation with Nocturne without our consent.</p>

        <h2>5. Intellectual Property</h2>
        <p>All content on the Site, including text, graphics, logos, images, product designs, and software, is the property of Nocturne or its licensors and is protected by United States and international intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent. The &quot;Nocturne&quot; name and logo are trademarks of {siteConfig.legal.companyName}.</p>

        <h2>6. User-Generated Content License</h2>
        <p>If you submit reviews, testimonials, photos, or other content to the Site (collectively, &quot;User Content&quot;), you grant Nocturne a perpetual, irrevocable, worldwide, royalty-free, non-exclusive, sublicensable license to use, reproduce, modify, adapt, publish, translate, distribute, and display such User Content in connection with the Site and our marketing efforts. You represent that you own or have the necessary rights to submit the User Content and that it does not violate any third-party rights.</p>

        <h2>7. Product Descriptions</h2>
        <p>We strive to display product descriptions, materials, dimensions, and specifications as accurately as possible. However, we do not warrant that product descriptions or other content on the Site is accurate, complete, reliable, current, or error-free. Colors shown on screen may vary from actual products due to monitor settings. If a product is not as described, your sole remedy is to return it in unused condition within the {siteConfig.returnsWindowDays}-day return window. See our <a href="/returns" className="text-[var(--accent)] hover:underline">Returns Policy</a> for details.</p>

        <h2>8. Pricing</h2>
        <p>All prices are listed in U.S. dollars and are subject to change without notice. We reserve the right to correct typographical errors in pricing. If you are charged an incorrect price, we will either contact you for instructions before shipping or cancel your order and refund the amount charged. Promotional discounts and coupon codes are subject to specific terms and may expire without notice.</p>

        <h2>9. Orders</h2>
        <p>Placing an order constitutes an offer to purchase, which we may accept or decline at our discretion. We reserve the right to refuse or cancel any order for any reason, including suspected fraud, stock limitations, or pricing errors. Order confirmation emails do not constitute acceptance until the product ships. If we cancel an order after payment, we will issue a full refund to your original payment method.</p>

        <h2>10. Shipping</h2>
        <p>We ship to addresses within the United States only. Shipping methods, rates, and free shipping thresholds are described in our <a href="/shipping" className="text-[var(--accent)] hover:underline">Shipping Policy</a>. Estimated delivery times are not guaranteed and are subject to carrier performance and external factors.</p>

        <h2>11. Returns</h2>
        <p>You may return eligible items within {siteConfig.returnsWindowDays} days of delivery subject to the conditions in our <a href="/returns" className="text-[var(--accent)] hover:underline">Returns Policy</a>. Certain items are non-returnable for hygiene reasons, including opened pillows and used mattress toppers.</p>

        <h2>12. Disclaimers</h2>
        <p>The Site and all products are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. Nocturne does not warrant that the Site will be uninterrupted, error-free, or secure. Products are not intended to diagnose, treat, cure, or prevent any medical condition, including sleep disorders. Consult a healthcare professional for medical advice.</p>

        <h2>13. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, Nocturne, its officers, directors, employees, affiliates, and licensors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of or related to your use of the Site or any product purchased from the Site. Our total aggregate liability for any claim arising out of or related to these Terms or the Site shall not exceed the amount you paid to Nocturne in the preceding twelve (12) months, or one hundred dollars ($100.00), whichever is greater.</p>

        <h2>14. Indemnification</h2>
        <p>You agree to indemnify, defend, and hold harmless Nocturne, its officers, directors, employees, and affiliates from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorney&apos;s fees, arising out of your use of the Site, your violation of these Terms, your violation of any third-party rights, or your User Content.</p>

        <h2>15. Limitation Period</h2>
        <p>Any claim or cause of action arising out of or related to these Terms or the Site must be filed within one (1) year after such claim or cause of action arose, or it shall be permanently barred.</p>

        <h2>16. Arbitration Agreement</h2>
        <p>Any dispute or claim arising out of or relating to these Terms, the Site, or any product purchased from the Site shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services) under the JAMS Streamlined Arbitration Rules then in effect. The arbitration shall be conducted in New York, New York. The arbitrator&apos;s award shall be final and binding, and judgment may be entered thereon in any court of competent jurisdiction. This arbitration agreement is made pursuant to a transaction involving interstate commerce and shall be governed by the Federal Arbitration Act, 9 U.S.C. §§ 1–16.</p>

        <h2>17. Class Action Waiver</h2>
        <p>You and Nocturne agree that each party may bring claims against the other only in an individual capacity and not as a plaintiff or class member in any purported class, consolidated, or representative proceeding. The arbitrator may not consolidate more than one person&apos;s claims and may not otherwise preside over any form of a representative or class proceeding.</p>

        <h2>18. Dispute Resolution</h2>
        <p>Prior to initiating arbitration, the parties shall attempt to resolve the dispute informally by sending a written notice of the dispute to the other party. If the dispute is not resolved within thirty (30) days, either party may commence arbitration. The parties agree to engage in good faith negotiations before seeking arbitration.</p>

        <h2>19. Governing Law</h2>
        <p>These Terms and any dispute arising out of or related to them shall be governed by and construed in accordance with the laws of the {siteConfig.legal.governingLaw}, without regard to its conflict of law provisions. For claims not subject to arbitration, you consent to the exclusive jurisdiction of the state and federal courts located in New York County, New York.</p>

        <h2>20. Force Majeure</h2>
        <p>Nocturne shall not be liable for any failure or delay in performance due to causes beyond its reasonable control, including but not limited to acts of God, natural disasters, pandemics, war, terrorism, civil unrest, government actions, labor disputes, supply chain disruptions, transportation failures, or internet or telecommunications outages.</p>

        <h2>21. Severability</h2>
        <p>If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court or arbitrator of competent jurisdiction, such provision shall be severed and the remaining provisions shall continue in full force and effect.</p>

        <h2>22. Waiver</h2>
        <p>The failure of Nocturne to enforce any right or provision of these Terms shall not constitute a waiver of such right or provision. No waiver shall be effective unless in writing and signed by an authorized representative of Nocturne.</p>

        <h2>23. Entire Agreement</h2>
        <p>These Terms, together with our <a href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</a>, <a href="/shipping" className="text-[var(--accent)] hover:underline">Shipping Policy</a>, <a href="/returns" className="text-[var(--accent)] hover:underline">Returns Policy</a>, <a href="/refund" className="text-[var(--accent)] hover:underline">Refund Policy</a>, and <a href="/warranty" className="text-[var(--accent)] hover:underline">Warranty Policy</a>, constitute the entire agreement between you and Nocturne regarding the use of the Site and supersede all prior or contemporaneous agreements and communications, whether oral or written.</p>

        <h2>24. Survival</h2>
        <p>Provisions of these Terms that by their nature should survive termination shall survive, including but not limited to sections on intellectual property, limitation of liability, indemnification, arbitration, governing law, and severability.</p>

        <h2>25. Assignment</h2>
        <p>You may not assign or transfer these Terms or your account without our prior written consent. Nocturne may assign these Terms, in whole or in part, without restriction, including in connection with a merger, acquisition, or sale of all or a portion of its assets. Any attempted assignment in violation of this section is void.</p>

        <h2>26. Third-Party Links</h2>
        <p>The Site may contain links to third-party websites that are not owned or controlled by Nocturne. We are not responsible for the content, privacy practices, or accuracy of third-party sites. Accessing third-party links is at your own risk, and Nocturne disclaims all liability for any damages resulting from their use.</p>

        <h2>27. Privacy</h2>
        <p>Your use of the Site is also governed by our <a href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</a>, which describes how we collect, use, and protect your personal information. By using the Site, you consent to the practices described in the Privacy Policy.</p>

        <h2>28. Cookies</h2>
        <p>We use only necessary cookies to operate the Site, such as for cart functionality and session management. For more information, see our <a href="/cookie-policy" className="text-[var(--accent)] hover:underline">Cookie Policy</a>.</p>

        <h2>29. Accessibility</h2>
        <p>Nocturne is committed to making the Site accessible to all users, including those with disabilities. See our <a href="/accessibility" className="text-[var(--accent)] hover:underline">Accessibility Statement</a> for more information about our compliance with WCAG 2.1 AA and the Americans with Disabilities Act.</p>

        <h2>30. Notices</h2>
        <p>Any notices to Nocturne shall be sent by email to {siteConfig.email} or by postal mail to the address listed below. Notices are deemed received upon confirmation of delivery for email or three (3) business days after mailing for postal mail.</p>

        <h2>31. Contact Information</h2>
        <p>If you have questions or concerns about these Terms, please contact us:</p>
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
