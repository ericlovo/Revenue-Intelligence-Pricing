import { motion } from "framer-motion";

const tiers = [
  {
    name: "Discovery Sprint",
    price: "$20K",
    period: "one-time",
    commitment: "2-week engagement",
    recommended: false,
    features: [
      "Real CRM + 1 additional data source",
      "3-5 actionable revenue insights",
      "Executive readout & recommendations",
      "Full credit toward ongoing commitment",
    ],
  },
  {
    name: "Insight (Entry)",
    price: "$15K",
    period: "/month",
    commitment: "3-month starter, then month-to-month",
    recommended: false,
    features: [
      "Up to 3 data sources",
      "Revenue intelligence dashboard",
      "Conversational chat agent",
      "Anomaly detection & alerts",
      "3 user seats",
    ],
  },
  {
    name: "Intelligence (Core)",
    price: "$25K",
    period: "/month",
    commitment: "6-month minimum",
    recommended: true,
    features: [
      "Unlimited data sources",
      "Predictive forecasting models",
      "5 user seats",
      "Custom automation workflows",
      "Dedicated support & onboarding",
    ],
  },
  {
    name: "Command (Enterprise)",
    price: "$35-50K",
    period: "/month",
    commitment: "12-month engagement",
    recommended: false,
    features: [
      "Everything in Intelligence",
      "Department-wide workflows",
      "RevOps integration support",
      "10 user seats",
      "Quarterly executive reviews",
    ],
  },
];

export default function PricingTiers() {
  return (
    <section className="py-16 md:py-20 -mx-6 md:-mx-12 px-6 md:px-12 bg-[#122a49]">
      <motion.p
        className="text-white/60 text-base font-medium tracking-widest uppercase mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Investment Tiers
      </motion.p>

      <div className="space-y-4 max-w-3xl mx-auto">
        {tiers.map((tier, i) => (
          <motion.div
            key={i}
            className="rounded-lg p-8 md:p-10 relative transition-all duration-300 bg-transparent"
            style={{
              border: "1px solid rgba(35, 119, 255, 0.3)",
              ...(tier.recommended ? { boxShadow: "0 0 20px rgba(35, 119, 255, 0.15), 0 0 40px rgba(35, 119, 255, 0.05)" } : {}),
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
          >
            {tier.recommended && (
              <span className="absolute -top-3 right-6 text-base font-semibold tracking-widest uppercase px-3 py-0.5 rounded-full border border-[#2377ff] bg-[#2377ff] text-white">
                Recommended
              </span>
            )}

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              {/* Left: name, price, commitment */}
              <div className="md:w-1/3">
                <h3 className="text-white font-semibold text-lg md:text-xl mb-1">
                  {tier.name}
                </h3>
                <p className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-1">
                  {tier.price}
                  <span className="text-white/50 text-base font-normal ml-1">{tier.period}</span>
                </p>
                <p className="text-white/50 text-base">{tier.commitment}</p>
              </div>

              {/* Right: features */}
              <ul className="md:w-2/3 space-y-3">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2 text-lg md:text-xl text-white/70">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2.5 ${tier.recommended ? "bg-[#5bb8f5]" : "bg-white/40"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
