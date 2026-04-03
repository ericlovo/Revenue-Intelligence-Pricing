import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, BarChart3, Brain, Shield, ChevronDown } from "lucide-react";

const tiers = [
  {
    name: "Discovery Sprint",
    price: "$20K",
    period: "one-time",
    commitment: "2-week engagement",
    icon: Zap,
    recommended: false,
    features: [
      "Real CRM + 1 additional data source",
      "3-5 actionable revenue insights",
      "Executive readout & recommendations",
      "Full credit toward ongoing commitment",
    ],
  },
  {
    name: "Insight",
    label: "Entry",
    price: "$15K",
    period: "/month",
    commitment: "3-month starter, then month-to-month",
    icon: BarChart3,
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
    name: "Intelligence",
    label: "Core",
    price: "$25K",
    period: "/month",
    commitment: "6-month minimum",
    icon: Brain,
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
    name: "Command",
    label: "Enterprise",
    price: "$35-50K",
    period: "/month",
    commitment: "12-month engagement",
    icon: Shield,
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
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-20">
      <motion.p
        className="text-text-tertiary text-sm font-medium tracking-widest uppercase mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Investment Tiers
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiers.map((tier, i) => {
          const Icon = tier.icon;
          const isExpanded = expanded === i;

          return (
            <motion.div
              key={i}
              className={`border rounded-lg p-6 text-center cursor-pointer transition-all duration-300 relative ${
                tier.recommended
                  ? "border-accent/30"
                  : "border-border"
              }`}
              style={
                tier.recommended
                  ? { boxShadow: "0 0 20px rgba(91, 184, 245, 0.1), 0 0 40px rgba(91, 184, 245, 0.03)" }
                  : {}
              }
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ borderColor: "rgba(255,255,255,0.12)" }}
              onClick={() => setExpanded(isExpanded ? null : i)}
            >
              {tier.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-semibold tracking-widest uppercase px-3 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent">
                  Recommended
                </span>
              )}

              <Icon size={24} className={`mx-auto mb-3 ${tier.recommended ? "text-accent" : "text-text-tertiary"}`} />

              <h3 className="text-text-primary font-semibold text-base mb-1">
                {tier.name}
              </h3>
              {tier.label && (
                <p className="text-text-tertiary text-[11px] tracking-wide uppercase mb-3">
                  {tier.label}
                </p>
              )}

              <p className="text-3xl font-bold text-text-primary tracking-tight mb-1">
                {tier.price}
                <span className="text-text-tertiary text-sm font-normal">{tier.period}</span>
              </p>
              <p className="text-text-tertiary text-sm mb-4">{tier.commitment}</p>

              <div className="flex items-center justify-center gap-1 text-text-tertiary text-sm">
                <span>Details</span>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={14} />
                </motion.div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.ul
                    className="mt-4 space-y-2 text-left"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="w-1 h-1 rounded-full bg-accent shrink-0 mt-2" />
                        {feature}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
