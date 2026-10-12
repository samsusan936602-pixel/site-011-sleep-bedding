import { siteConfig } from "@/config/site";

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Shipping Policy</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 23, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. Domestic Shipping Only</h2>
        <p>JANI ZORVEX ships exclusively to addresses within the 50 United States. We do not ship internationally, to U.S. territories, or to APO/FPO/DPO addresses at this time. Orders with non-U.S. shipping addresses will be canceled and refunded.</p>

        <h2>2. Processing Time</h2>
        <p>Orders are processed within 1–2 business days after payment confirmation. Processing time does not include weekends or federal holidays. Orders placed on Friday after 12:00 PM ET, Saturday, or Sunday will be processed on the following Monday. During peak seasons, processing may take up to 3 business days.</p>

        <h2>3. Shipping Methods and Rates</h2>
        <p>We offer the following shipping methods within the contiguous United States:</p>
        <ul>
          <li><strong>Standard Shipping</strong> — ${siteConfig.shipping.standardRate} (3–5 business days)</li>
          <li><strong>Expedited Shipping</strong> — ${siteConfig.shipping.expeditedRate} (2–3 business days)</li>
          <li><strong>Overnight Shipping</strong> — ${siteConfig.shipping.overnightRate} (1 business day, order by 12:00 PM ET)</li>
        </ul>

        <h2>4. Free Shipping Threshold</h2>
        <p>Free standard shipping is offered on all orders totaling ${siteConfig.shipping.freeThreshold}.00 or more before taxes and after any discounts. Free shipping applies only to standard shipping within the contiguous United States. Expedited and overnight shipping rates still apply if you select those methods.</p>

        <h2>5. Hawaii and Alaska Surcharges</h2>
        <p>Orders shipping to Hawaii or Alaska incur a surcharge of $15.00 per package in addition to the selected shipping rate. Free standard shipping does not apply to Hawaii or Alaska; however, the ${siteConfig.shipping.freeThreshold}.00 threshold still waives the base standard rate — only the $15.00 surcharge applies. Delivery times to Hawaii and Alaska may take 5–10 business days.</p>

        <h2>6. PO Box Restrictions</h2>
        <p>We ship to PO Boxes via USPS only for standard shipping. Expedited and overnight shipping methods are not available for PO Box addresses. Oversized items, including weighted blankets over 20 lbs and mattress toppers, cannot be shipped to PO Boxes. Please provide a street address for these items.</p>

        <h2>7. APO/FPO Addresses</h2>
        <p>We do not currently ship to APO, FPO, or DPO military addresses. We apologize for the inconvenience and are working to expand our shipping capabilities to serve military families in the future.</p>

        <h2>8. Duties and Tariffs</h2>
        <p>Because we ship only within the United States, no import duties or tariffs apply to orders delivered to U.S. addresses. All prices shown on the Site include applicable domestic taxes where required. JANI ZORVEX is not responsible for any customs fees that may apply if you arrange for a package to be forwarded to an international address.</p>

        <h2>9. Tracking</h2>
        <p>Once your order ships, you will receive a shipping confirmation email containing a tracking number and a link to track your package. You can also view tracking information by logging into your account and navigating to your order history. Tracking may take up to 24 hours to update after you receive the shipping confirmation.</p>

        <h2>10. Lost Packages</h2>
        <p>If your tracking information shows delivered but you have not received your package, please contact us at {siteConfig.email} within 5 business days of the delivery date. We will initiate a carrier investigation and work with you to resolve the issue. JANI ZORVEX is not responsible for packages marked as delivered that are stolen from your porch or mailbox — we recommend providing a secure delivery location.</p>

        <h2>11. Shipping Delays</h2>
        <p>Estimated delivery times are not guaranteed and are subject to carrier delays, weather conditions, natural disasters, peak shipping seasons, and other factors beyond our control. JANI ZORVEX is not liable for shipping delays caused by carriers. If your order is significantly delayed (more than 7 business days beyond the estimated delivery date), contact us and we will follow up with the carrier.</p>

        <h2>12. Incorrect Addresses</h2>
        <p>You are responsible for providing an accurate and complete shipping address. If a package is returned to us due to an incorrect or insufficient address, we will contact you to arrange reshipment. Additional shipping charges may apply. If the order is undeliverable and returned to us, we will issue a refund for the product cost minus original shipping charges.</p>

        <h2>13. Contact Us</h2>
        <p>If you have questions about shipping, please contact us:</p>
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
