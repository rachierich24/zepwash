"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, HelpCircle } from "lucide-react";

interface Plan {
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  desc: string;
  features: string[];
  recommended: boolean;
  cta: string;
  badge?: string;
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const plans: Plan[] = [
    {
      name: "Sedan Core",
      priceMonthly: 29,
      priceAnnual: 24,
      desc: "Perfect for secondary cars or lighter daily use.",
      features: [
        "15 Washes / Month (Alternate Days)",
        "Waterless Eco-Wash detailing",
        "Glass & mirror wipe down",
        "Microfiber scratchless towels",
        "Attendance logs (No Photos)",
        "Priority Customer Support"
      ],
      recommended: false,
      cta: "Start Basic Plan"
    },
    {
      name: "Sedan Elite",
      priceMonthly: 49,
      priceAnnual: 41,
      desc: "Our most popular package for daily office commuters.",
      features: [
        "26 Washes / Month (Daily except Sun)",
        "Exterior gloss-refining eco wash",
        "Tyre cleaning & premium glazing",
        "Interior vacuuming (2x / Month)",
        "Before/After photo proof uploads",
        "GPS verified check-in log",
        "One-click dispute supervisor audit",
        "Priority Supervisor Escalations"
      ],
      recommended: true,
      badge: "Best Value",
      cta: "Subscribe to Elite"
    },
    {
      name: "SUV / Luxury Elite",
      priceMonthly: 79,
      priceAnnual: 67,
      desc: "Tailored treatment for premium SUVs and sports cars.",
      features: [
        "26 Washes / Month (Daily except Sun)",
        "Over-sized SUV body care support",
        "Spray ceramic coat sealant (1x / Month)",
        "Deep alloy wheel brake-dust detailing",
        "Interior vacuum & dashboard polish (4x)",
        "Before/After photo proof uploads",
        "GPS verified check-in log",
        "Supervisor onsite audit checking",
        "24/7 dedicated support manager"
      ],
      recommended: false,
      cta: "Start Premium Care"
    }
  ];

  return (
    <section id="pricing" className="relative z-10 py-32 bg-midnight border-t border-white/5">
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[450px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/5 blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan">
            <Sparkles className="h-3 w-3" />
            <span>Pricing Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Transparent Pricing Plans
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Select a package suited to your vehicle class and detailing frequency. Pause or resume your cycle anytime.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-8 flex items-center justify-center">
            <div className="relative flex items-center bg-white/[0.02] border border-white/5 p-1 rounded-full backdrop-blur-md">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-colors ${
                  billingCycle === "monthly" ? "text-white" : "text-zinc-500 hover:text-white"
                }`}
              >
                {billingCycle === "monthly" && (
                  <motion.div
                    layoutId="pricing-billing-glow"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`relative px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center gap-1.5 ${
                  billingCycle === "annual" ? "text-white" : "text-zinc-500 hover:text-white"
                }`}
              >
                {billingCycle === "annual" && (
                  <motion.div
                    layoutId="pricing-billing-glow"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                <span>Annual</span>
                <span className="text-[9px] bg-electric text-white px-1.5 py-0.5 rounded font-black">Save 15%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const currentPrice = billingCycle === "monthly" ? plan.priceMonthly : plan.priceAnnual;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.recommended
                    ? "bg-white/[0.03] border-2 border-electric/60 shadow-[0_20px_50px_rgba(37,99,235,0.15)] scale-[1.03] z-10"
                    : "bg-white/[0.01] border border-white/5 hover:border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.3)] hover:-translate-y-1"
                }`}
              >
                {/* Recommended Badge */}
                {plan.recommended && plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-electric text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.4)]">
                    {plan.badge}
                  </span>
                )}

                {/* Top Info */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed min-h-[32px]">{plan.desc}</p>
                  </div>

                  {/* Pricing value */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">${currentPrice}</span>
                    <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">/ vehicle / mo</span>
                  </div>

                  {/* Divider line */}
                  <div className="h-px bg-white/5" />

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-neon-cyan shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-zinc-300 leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-8">
                  <button
                    className={`w-full py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 active:scale-98 ${
                      plan.recommended
                        ? "bg-electric hover:bg-electric/90 text-white shadow-[0_0_15px_rgba(37,99,235,0.35)]"
                        : "bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/10"
                    }`}
                  >
                    {plan.cta}
                  </button>
                  <p className="text-[10px] text-zinc-500 text-center mt-3">
                    Tax inclusive &bull; 7-day money back guarantee
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
