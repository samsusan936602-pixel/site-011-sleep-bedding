import { siteConfig } from "@/config/site";

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Returns Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 23, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Return Window</h2>
        <p>You may request a return within {siteConfig.returnsWindowDays} days of the delivery date. The {siteConfig.returnsWindowDays}-day window begins on the date the carrier marks the package as delivered. Returns requested after the {siteConfig.returnsWindowDays}-day window will not be accepted. See our <a href="/refund" className="text-[var(--accent)] hover:underline">Refund Policy</a> for refund processing timelines.</p>

        <h2>2. Eligible Items</h2>
        <p>To be eligible for a return, items must be unused, in their original packaging, and in the same condition that you received them. All product tags, inserts, and accessories must be included. Items must be free of odors, stains, pet hair, and other signs of use. We reserve the right to refuse returns that do not meet these criteria.</p>

        <h2>3. Non-Returnable Items</h2>
        <p>For hygiene and safety reasons, the following items are non-returnable: (a) pillows that have been opened or removed from their original packaging; (b) mattress toppers that have been used, unrolled, or expanded; (c) sleep masks that have been worn; (d) bedding sets that have been washed or slept in; (e) gift cards; (f) final sale or clearance items; and (g) items purchased as &quot;open box&quot; or &quot;final sale.&quot;</p>

        <h2>4. Return Process</h2>
        <p>To initiate a return, log into your account, go to your order history, and select the item(s) you wish to return. Alternatively, contact us at {siteConfig.email} with your order number and the reason for the return. We will review your request and, if approved, send you a Return Merchandise Authorization (RMA) number and return instructions within 2 business days.</p>

        <h2>5. Return Labels</h2>
        <p>We provide prepaid return shipping labels for eligible returns. The cost of the return label (${siteConfig.shipping.standardRate}) will be deducted from your refund. If you choose to use your own shipping method, you are responsible for the package until it reaches our facility. We recommend using a trackable shipping service.</p>

        <h2>6. Exchange Process</h2>
        <p>To exchange an item for a different size, color, or product, follow the return process above and place a new order for the desired item. This ensures the fastest processing. If the new item is lower in price, the difference will be refunded per our <a href="/refund" className="text-[var(--accent)] hover:underline">Refund Policy</a>. If the new item is higher in price, the difference will be charged to your original payment method.</p>

        <h2>7. High-Value Items</h2>
        <p>Orders containing items valued at $500 or more require shipping insurance for returns. We will provide an insured return label at no additional cost for these items. High-value returns must be shipped in their original packaging with all accessories. If a high-value item is damaged during return shipping due to improper packaging, the refund may be reduced accordingly.</p>

        <h2>8. Damaged or Defective Items</h2>
        <p>If your item arrives damaged or defective, you must notify us within 48 hours of delivery by emailing {siteConfig.email} with your order number and photos of the damage. We will arrange for a replacement or full refund at no cost to you. Items reported as damaged after 48 hours of delivery will be evaluated on a case-by-case basis and may be subject to the standard return process.</p>

        <h2>9. Restocking Fees</h2>
        <p>A restocking fee of 15% applies to returns of mattress toppers and bedding sets that are returned in resalable condition. The restocking fee is deducted from your refund amount. No restocking fee applies to damaged, defective, or incorrectly shipped items.</p>

        <h2>10. International Returns</h2>
        <p>Because we ship only within the United States, international returns are not applicable. If you forwarded a package to an international address and wish to return it, you are responsible for shipping the item back to our U.S. facility at your own expense. Original shipping charges are non-refundable.</p>

        <h2>11. Refund Timing</h2>
        <p>Once we receive and inspect your returned item, we will process your refund within 3–5 business days. Refunds are issued to the original payment method and may take an additional 5–10 business days to appear on your statement. See our <a href="/refund" className="text-[var(--accent)] hover:underline">Refund Policy</a> for full details.</p>

        <h2>12. Contact Us</h2>
        <p>If you have questions about returns, please contact us:</p>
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
