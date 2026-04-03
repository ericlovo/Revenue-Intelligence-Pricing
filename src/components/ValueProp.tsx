import { motion } from "framer-motion";

export default function ValueProp() {
  return (
    <section className="py-16 md:py-20 text-center">
      <motion.p
        className="text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        Every organization we work with faces the same core problem: <span className="text-text-primary font-semibold">critical revenue data is fragmented across systems that don't talk to each other.</span> The result is stale reports, missed signals, and decisions made on incomplete information. What we build isn't another dashboard. It's a unified decision-making infrastructure that delivers ROI from week one.
      </motion.p>
    </section>
  );
}
