import { motion } from "framer-motion";

const competitors = [
  { name: "Palantir Foundry", price: "$150-190K/mo", highlight: false },
  { name: "In-House Engineering Team", price: "$80-150K/mo", highlight: false },
  { name: "Enterprise Platforms (Domo, Tableau+)", price: "$50-100K/mo", highlight: false },
  { name: "PerformanceLabs + Aplora", price: "$20-25K/mo", highlight: true },
  { name: "Generic BI Tools", price: "$5-15K/mo", highlight: false },
];

export default function MarketPositioning() {
  return (
    <section className="py-16 md:py-20">
      <motion.p
        className="text-text-tertiary text-base font-medium tracking-widest uppercase mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Where We Sit in the Market
      </motion.p>

      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="border border-border rounded-lg overflow-hidden">
          {competitors.map((comp, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-8 py-5 border-b border-border last:border-b-0 ${
                comp.highlight ? "bg-accent/[0.03]" : ""
              }`}
            >
              <span className={`text-lg md:text-xl ${comp.highlight ? "text-accent font-semibold" : "text-text-secondary"}`}>
                {comp.name}
              </span>
              <span className={`text-lg md:text-xl font-semibold ${comp.highlight ? "text-accent" : "text-text-primary"}`}>
                {comp.price}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom line ROI stats */}
        <div className="flex items-center justify-center gap-8 mt-8">
          <div className="text-center">
            <p className="text-accent text-4xl md:text-5xl font-bold">5-6X</p>
            <p className="text-text-tertiary text-base tracking-wide uppercase">First-Year ROI</p>
          </div>
          <div className="h-10 w-px bg-border" />
          <div className="text-center">
            <p className="text-accent text-4xl md:text-5xl font-bold">&lt;90 Days</p>
            <p className="text-text-tertiary text-base tracking-wide uppercase">Payback Period</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
