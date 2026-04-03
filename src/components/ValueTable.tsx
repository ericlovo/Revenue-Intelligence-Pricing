import { motion } from "framer-motion";

const rows = [
  { label: "Revenue recovery from blind spot elimination", value: "$1.0M" },
  { label: "Budget efficiency from tool consolidation", value: "$150-250K" },
  { label: "Tool displacement savings", value: "$150-300K" },
  { label: "Forecast improvement value", value: "$500K" },
];

const total = "$1.8-2.05M";

export default function ValueTable() {
  return (
    <section className="py-16 md:py-20">
      <motion.p
        className="text-text-tertiary text-base font-medium tracking-widest uppercase mb-3 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Quantified Annual Value
      </motion.p>
      <motion.p
        className="text-text-secondary text-lg md:text-xl mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        For a $50M revenue company
      </motion.p>

      <motion.div
        className="border border-border rounded-lg overflow-hidden max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {rows.map((row, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-8 py-5 border-b border-border last:border-b-0"
          >
            <span className="text-text-secondary text-lg md:text-xl">{row.label}</span>
            <span className="text-text-primary text-lg md:text-xl font-semibold">{row.value}</span>
          </div>
        ))}
        {/* Total */}
        <div className="flex items-center justify-between px-8 py-5 bg-accent/[0.03] border-t border-accent/20">
          <span className="text-text-primary text-lg md:text-xl font-semibold">Total Annual Value</span>
          <span className="text-accent text-4xl md:text-5xl font-bold">{total}</span>
        </div>
      </motion.div>
    </section>
  );
}
