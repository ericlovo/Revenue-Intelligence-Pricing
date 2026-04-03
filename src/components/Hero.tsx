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
        <img src={logoPerformanceLabs} alt="PerformanceLabs" className="w-[77px] h-[77px] md:w-24 md:h-24 rounded-lg" />
        <div className="h-14 md:h-16 w-px bg-white/20" />
        <img src={logoAplora} alt="Aplora.ai" className="w-[51px] h-[51px] md:w-16 md:h-16 ml-8" />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-3xl md:text-4xl font-bold tracking-tight text-text-primary mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Agentic Revenue Intelligence
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-base md:text-lg text-text-secondary mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Investment & Value Guide
      </motion.p>

      {/* Tagline */}
      <motion.p
        className="text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed italic"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        "Your data infrastructure should be a <span className="text-text-primary">competitive weapon</span>, not a reporting obligation."
      </motion.p>
    </section>
  );
}
