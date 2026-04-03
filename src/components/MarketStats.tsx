import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  {
    value: "20-30%",
    label: "Annual revenue lost to data silo inefficiencies",
    source: "IDC Market Research",
  },
  {
    value: "$12.9M",
    label: "Average annual cost of poor data quality per organization",
    source: "Gartner",
  },
  {
    value: "315-542%",
    label: "3-year ROI for comparable agentic intelligence platforms",
    source: "Forrester TEI Studies",
  },
];

export default function MarketStats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 md:py-20">
      <motion.p
        className="text-text-tertiary text-base font-medium tracking-widest uppercase mb-10 text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        The Market Reality
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="border border-border rounded-lg p-8 text-center flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ borderColor: "rgba(255,255,255,0.12)" }}
          >
            <p className="text-4xl md:text-5xl font-bold text-text-secondary tracking-tight mb-3">
              {stat.value}
            </p>
            <p className="text-text-secondary text-lg md:text-xl leading-relaxed mb-3 flex-1">
              {stat.label}
            </p>
            <p className="text-text-tertiary text-[11px] tracking-wide uppercase mt-auto">
              {stat.source}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
