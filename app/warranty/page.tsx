import { siteConfig } from "@/config/site";

export default function WarrantyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Warranty Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 23, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Warranty Coverage</h2>
        <p>JANI ZORVEX provides the following limited warranties on our products, commencing from the date of purchase:</p>
        <ul>
          <li><strong>Mattress Toppers</strong> — 1 year</li>
          <li><strong>Pillows</strong> — 1 year</li>
          <li><strong>Weighted Blankets</strong> — 1 year</li>
          <li><strong>Bedding Sets</strong> — 30 days</li>
          <li><strong>Sleep Masks</strong> — 30 days</li>
          <li><strong>Sleep Accessories</strong> — 1 year</li>
        </ul>
        <p>This warranty covers manufacturing defects in materials and workmanship under normal use conditions.</p>

        <h2>2. Non-Transferable</h2>
        <p>This warranty is non-transferable and applies only to the original purchaser who bought the product directly from JANI ZORVEX or an authorized retailer. Proof of purchase from JANI ZORVEX is required for all warranty claims. Products purchased from third-party sellers, unauthorized resellers, or second-hand markets are not covered.</p>

        <h2>3. Proof of Purchase</h2>
        <p>All warranty claims require proof of purchase in the form of an order number, purchase receipt, or order confirmation email from JANI ZORVEX. Without valid proof of purchase, warranty claims cannot be processed. The purchase date on the order confirmation establishes the start of the warranty period.</p>

        <h2>4. Warranty Exclusions</h2>
        <p>This warranty does not cover: (a) normal wear and tear; (b) damage caused by misuse, abuse, negligence, or improper care; (c) damage from unauthorized repairs or modifications; (d) damage from stains, spills, or exposure to moisture not consistent with product care instructions; (e) changes in firmness, color, or texture that occur naturally over time; (f) damage from improper cleaning methods; (g) damage during shipping (covered separately under our <a href="/returns" className="text-[var(--accent)] hover:underline">Returns Policy</a>); (h) preferences regarding firmness, comfort, or fit that are not defects; or (i) commercial use of products designed for residential use.</p>

        <h2>5. Remedies</h2>
        <p>If a valid warranty claim is approved, JANI ZORVEX will, at its sole discretion, provide one of the following remedies: (a) <strong>Repair</strong> the defective product; (b) <strong>Replace</strong> the defective product with the same or a comparable product; or (c) <strong>Refund</strong> the original purchase price. The remedy chosen is at JANI ZORVEX&apos;s discretion based on the nature of the defect and product availability.</p>

        <h2>6. Claim Process</h2>
        <p>To file a warranty claim, contact us at {siteConfig.email} with the following information: (a) your order number; (b) a description of the defect; (c) clear photos or videos showing the defect; and (d) your shipping address. We will review your claim within 5 business days and provide instructions for next steps. Approved warranty claims require the defective product to be returned to JANI ZORVEX before a replacement or refund is issued, unless we instruct otherwise.</p>

        <h2>7. Shipping for Warranty Claims</h2>
        <p>If your warranty claim is approved, JANI ZORVEX will cover the cost of shipping the replacement product to you. You are responsible for shipping the defective product back to us unless we provide a prepaid return label. Replacement products are shipped via standard shipping within the United States.</p>

        <h2>8. Limitation of Warranty</h2>
        <p>This warranty is in lieu of all other warranties, express or implied, including but not limited to warranties of merchantability and fitness for a particular purpose. JANI ZORVEX&apos;s total liability under this warranty shall not exceed the original purchase price of the product. This warranty gives you specific legal rights, and you may have additional rights that vary by state.</p>

        <h2>9. Governing Law</h2>
        <p>This warranty shall be governed by and construed in accordance with the laws of the {siteConfig.legal.governingLaw}. Any disputes arising under this warranty shall be resolved in accordance with the dispute resolution and arbitration provisions set forth in our <a href="/terms" className="text-[var(--accent)] hover:underline">Terms of Service</a>.</p>

        <h2>10. Contact Us</h2>
        <p>If you have questions about our warranty, please contact us:</p>
        <p>Email: {siteConfig.email}</p>
      </div>
      <div className="mt-12 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-muted)]">
        <p>{siteConfig.legal.companyName}<br />
        {siteConfig.address.street}<br />
        {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />
        {siteConfig.email}</p>
      </div>
    </div>
  );
}
