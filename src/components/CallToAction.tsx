import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="py-16 md:py-20 text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-text-primary mb-4 tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Start a Discovery Sprint
      </motion.h2>

      <motion.p
        className="text-text-secondary text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Two weeks. Real data. Actionable insights. Full credit toward any tier.
      </motion.p>

      <motion.a
        href="mailto:tony@performancelabs.ai"
        className="inline-block text-accent text-base md:text-lg font-medium border-b border-accent/30 pb-0.5 hover:border-accent transition-colors"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ y: -1 }}
      >
        tony@performancelabs.ai
      </motion.a>
    </section>
  );
}
