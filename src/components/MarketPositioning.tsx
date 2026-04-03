import { motion } from "framer-motion";

const competitors = [
  { name: "Generic BI Tools", price: "$5-15K/mo", roi: "1-2X", payback: "12-18 months", highlight: false },
  { name: "PerformanceLabs + Aplora", price: "$20-25K/mo", roi: "5-6X", payback: "<90 days", highlight: true },
  { name: "Enterprise Platforms", price: "$50-100K/mo", roi: "2-3X", payback: "12+ months", highlight: false },
  { name: "In-House Build", price: "$80-150K/mo", roi: "1-2X", payback: "18-24 months", highlight: false },
];

export default function MarketPositioning() {
  return (
    <section className="py-16 md:py-20">
      <motion.p
        className="text-text-tertiary text-sm font-medium tracking-widest uppercase mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Market Positioning
      </motion.p>

      <motion.div
        className="border border-border rounded-lg overflow-hidden max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="grid grid-cols-4 gap-0 px-6 py-3 border-b border-border bg-bg-raised">
          <span className="text-text-tertiary text-[11px] tracking-wide uppercase font-medium">Solution</span>
          <span className="text-text-tertiary text-[11px] tracking-wide uppercase font-medium text-center">Monthly Cost</span>
          <span className="text-text-tertiary text-[11px] tracking-wide uppercase font-medium text-center">First-Year ROI</span>
          <span className="text-text-tertiary text-[11px] tracking-wide uppercase font-medium text-center">Payback</span>
        </div>

        {competitors.map((comp, i) => (
          <div
            key={i}
            className={`grid grid-cols-4 gap-0 px-6 py-4 border-b border-border last:border-b-0 ${
              comp.highlight ? "bg-accent/[0.03]" : ""
            }`}
          >
            <span className={`text-sm ${comp.highlight ? "text-accent font-semibold" : "text-text-secondary"}`}>
              {comp.name}
            </span>
            <span className={`text-sm text-center ${comp.highlight ? "text-text-primary font-semibold" : "text-text-secondary"}`}>
              {comp.price}
            </span>
            <span className={`text-sm text-center ${comp.highlight ? "text-accent font-semibold" : "text-text-secondary"}`}>
              {comp.roi}
            </span>
            <span className={`text-sm text-center ${comp.highlight ? "text-accent font-semibold" : "text-text-secondary"}`}>
              {comp.payback}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
