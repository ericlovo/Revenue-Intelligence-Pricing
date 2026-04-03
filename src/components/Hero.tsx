import { motion } from "framer-motion";
import logoPerformanceLabs from "../assets/logo-performancelabs.png";
import logoAplora from "../assets/aplora-icon.svg";

export default function Hero() {
  return (
    <section className="py-16 md:py-24 text-center">
      {/* Logos */}
      <motion.div
        className="flex items-center justify-center gap-8 md:gap-10 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img src={logoPerformanceLabs} alt="PerformanceLabs" className="w-[77px] h-[77px] md:w-24 md:h-24 rounded-lg mix-blend-lighten" />
        <div className="h-14 md:h-16 w-px bg-white/20" />
        <img src={logoAplora} alt="Aplora.ai" className="w-[51px] h-[51px] md:w-16 md:h-16 ml-8" />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary mb-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Agentic Revenue Intelligence
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-lg md:text-xl text-text-secondary mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Investment & Value Guide
      </motion.p>

      <motion.p
        className="text-text-secondary text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        Every organization we work with faces the same core problem: <span className="text-text-primary font-semibold">critical revenue data is fragmented across systems that don't talk to each other.</span> The result is stale reports, missed signals, and decisions made on incomplete information. What we build isn't another dashboard. It's a unified decision-making infrastructure that delivers ROI from week one.
      </motion.p>
    </section>
  );
}
