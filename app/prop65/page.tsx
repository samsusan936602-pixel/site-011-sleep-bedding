import { siteConfig } from "@/config/site";

export default function Prop65Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Proposition 65 Warning</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">Last updated: September 23, 2026</p>
      <div className="prose-legal mt-8">
        <h2>1. What Is Proposition 65</h2>
        <p>Proposition 65 is a California law officially known as the Safe Drinking Water and Toxic Enforcement Act of 1986. It requires businesses to provide warnings to California residents about exposures to chemicals that have been identified by the State of California as causing cancer, birth defects, or other reproductive harm. The law maintains a list of chemicals that is updated annually by the Office of Environmental Health Hazard Assessment (OEHHA).</p>

        <h2>2. Why This Warning Is Provided</h2>
        <p>Some JANI ZORVEX products may contain trace amounts of chemicals listed under Proposition 65. While we believe our products are safe when used as intended, we provide this warning to comply with California law and to ensure that California consumers are informed about potential exposures. The presence of a warning does not necessarily mean that a product will cause harm, as Proposition 65 sets thresholds that are often far below federal safety standards.</p>

        <h2>3. Listed Chemicals</h2>
        <p>The Proposition 65 list includes over 900 chemicals. Chemicals that may be relevant to our products include, but are not limited to: lead, cadmium, phthalates, flame retardants, and certain dyes. The full list is available at <a href="https://www.p65warnings.ca.gov" className="text-[var(--accent)] hover:underline">www.p65warnings.ca.gov</a>.</p>

        <h2>4. Lead and Cadmium Disclosure</h2>
        <p>Some metal components used in zippers, buttons, or decorative elements on bedding sets and accessories may contain trace amounts of lead or cadmium. These elements are used in manufacturing processes for metal hardware and may be present at levels that trigger Proposition 65 notification requirements. Exposure to lead and cadmium is associated with cancer, birth defects, and reproductive harm.</p>

        <h2>5. Foam Products and Flame Retardants</h2>
        <p>Memory foam mattress toppers and pillows may contain trace amounts of flame retardant chemicals. While all our foam products meet federal flammability standards (16 CFR Part 1632 and 1633), some flame retardant chemicals used in foam manufacturing are listed under Proposition 65. These chemicals may be present at levels that require a warning under California law.</p>

        <h2>6. Silk Products and Dyes</h2>
        <p>Silk sleep masks and silk pillowcases are dyed using commercial textile dyes. Some textile dyes and their byproducts are listed under Proposition 65. While our silk products are manufactured to minimize chemical residues, trace amounts of dye-related chemicals may be present and could require a Proposition 65 warning for California residents.</p>

        <h2>7. Product Categories</h2>
        <p>The following JANI ZORVEX product categories may carry a Proposition 65 warning: (a) mattress toppers (foam-related chemicals); (b) pillows (foam and component chemicals); (c) weighted blankets (metal components and fill materials); (d) bedding sets (dyes and metal hardware); (e) sleep masks (dyes and elastic components); and (f) sleep accessories (various materials). Individual product pages indicate whether a specific product carries a Proposition 65 warning.</p>

        <h2>8. Additional Information</h2>
        <p>For more information about Proposition 65, please visit the OEHHA website at <a href="https://www.p65warnings.ca.gov" className="text-[var(--accent)] hover:underline">www.p65warnings.ca.gov</a>. If you have specific questions about Proposition 65 warnings on JANI ZORVEX products, contact us at {siteConfig.email}.</p>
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
