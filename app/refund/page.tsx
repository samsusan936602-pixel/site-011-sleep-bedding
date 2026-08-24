import { siteConfig } from "@/config/site";

export default function RefundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Refund Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: August 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Refund Authorization</h2>
        <p>All refunds require prior authorization from Nocturne. Refunds are issued only after a returned item has been received, inspected, and approved per our <a href="/returns" className="text-[var(--accent)] hover:underline">Returns Policy</a>. If your return is approved, we will initiate a refund to your original payment method. If your return is denied, we will contact you with an explanation and the item will be returned to you at our expense.</p>

        <h2>2. Original Payment Method</h2>
        <p>All refunds are issued to the original payment method used for the purchase. We cannot refund to a different credit card, bank account, or payment method. If the original payment method is no longer active, please contact us at {siteConfig.email} to make alternative arrangements.</p>

        <h2>3. Processing Time</h2>
        <p>Once a refund is authorized and processed, it typically takes 5–10 business days for the funds to appear on your bank or credit card statement. Processing times vary depending on your financial institution. PayPal refunds may appear within 3–5 business days. Nocturne is not responsible for delays caused by your bank or payment processor.</p>

        <h2>4. Full Refunds</h2>
        <p>Full refunds are issued for: (a) items returned within the {siteConfig.returnsWindowDays}-day window that are unused and in original packaging; (b) orders canceled before shipping; (c) damaged or defective items reported within 48 hours of delivery; and (d) incorrect items shipped by Nocturne. Full refunds include the product cost but may exclude original shipping charges unless the return is due to our error.</p>

        <h2>5. Partial Refunds</h2>
        <p>Partial refunds may be issued at our discretion in the following circumstances: (a) items returned with missing parts, accessories, or packaging; (b) items showing signs of use beyond what is necessary to inspect the product; (c) items returned after the {siteConfig.returnsWindowDays}-day window but accepted as a courtesy; and (d) items with minor cosmetic damage not affecting functionality. The refund amount will reflect the diminished value of the item.</p>

        <h2>6. Sale Items</h2>
        <p>Sale and clearance items purchased at a discounted price are eligible for refunds at the purchase price, not the original retail price. Final sale items are non-refundable and non-returnable. If a sale item is defective, it may be exchanged for the same item or refunded at the purchase price.</p>

        <h2>7. Gift Cards</h2>
        <p>Gift cards are non-refundable and cannot be redeemed for cash except where required by law. If you return an item purchased with a gift card, the refund will be issued back to the original gift card. Lost or stolen gift cards will not be replaced. Gift card balances do not expire.</p>

        <h2>8. Shipping Costs</h2>
        <p>Original shipping charges are non-refundable except when the return is due to our error (wrong item shipped, damaged product, or defective product). Return shipping costs are the responsibility of the customer unless the return is due to our error or the item is damaged or defective. Prepaid return label fees are deducted from the refund amount.</p>

        <h2>9. Order Cancellation</h2>
        <p>You may cancel an order free of charge if it has not yet shipped. To cancel, contact us at {siteConfig.email} or call {siteConfig.phone} as soon as possible. If the order has already shipped, it cannot be canceled and you must follow the standard return process. Orders canceled before shipping receive a full refund including shipping charges.</p>

        <h2>10. Exchange Price Differences</h2>
        <p>If you exchange an item for a lower-priced product, the difference will be refunded to your original payment method within 5–10 business days. If you exchange for a higher-priced product, the difference will be charged to your original payment method. If the original payment method cannot be charged, we will contact you for an alternative payment method.</p>

        <h2>11. Non-Refundable Items</h2>
        <p>The following items are non-refundable: (a) opened pillows and used mattress toppers for hygiene reasons; (b) gift cards; (c) final sale and clearance items; (d) items returned outside the {siteConfig.returnsWindowDays}-day window without prior authorization; and (e) items damaged due to customer misuse. See our <a href="/returns" className="text-[var(--accent)] hover:underline">Returns Policy</a> for the full list of non-returnable items.</p>

        <h2>12. Contact Us</h2>
        <p>If you have questions about refunds, please contact us:</p>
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
