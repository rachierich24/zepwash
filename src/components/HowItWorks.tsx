"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, UserPlus, ShieldCheck, Camera, Smartphone, Sparkles } from "lucide-react";

interface Step {
  number: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  detail: string;
}

export default function HowItWorks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const steps: Step[] = [
    {
      number: "01",
      title: "Subscribe Online",
      desc: "Select a plan that matches your vehicle type and washing frequency requirements.",
      icon: Calendar,
      detail: "Flexible monthly cycles, pause/resume anytime with a single tap in the app."
    },
    {
      number: "02",
      title: "Assign Dedicated Cleaner",
      desc: "A verified professional cleaner is assigned specifically to your vehicle profile.",
      icon: UserPlus,
      detail: "Background-checked, trained, and rating-monitored local wash technicians."
    },
    {
      number: "03",
      title: "Daily Morning Wash",
      desc: "Your assigned cleaner washes your vehicle at your doorstep before 7:30 AM.",
      icon: ShieldCheck,
      detail: "Waterless premium solution, micro-fiber towels to prevent micro-scratches."
    },
    {
      number: "04",
      title: "Photo Verification",
      desc: "Receive before/after high-res photos on completion, uploaded directly to your panel.",
      icon: Camera,
      detail: "Visual audit records containing timestamps and quality checklists."
    },
    {
      number: "05",
      title: "Track in App",
      desc: "Manage attendance, schedule logs, request support, or review logs on the fly.",
      icon: Smartphone,
      detail: "Automated billing tracking, vacation mode settings, and chat escalation."
    }
  ];

  return (
    <section id="how-it-works" className="relative z-10 py-24 bg-midnight overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-0 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-electric/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan"
          >
            <Sparkles className="h-3 w-3" />
            <span>Structured Process</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
          >
            How ZepWash Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg text-zinc-400"
          >
            We've digitized the traditional car wash. Experience five simple steps from subscription to daily morning sparkle.
          </motion.p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Timeline connecting line (desktop only) */}
          <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gradient-to-r from-electric/10 via-electric/30 to-neon-cyan/10 -translate-y-[135px] hidden lg:block -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isHovered = hoveredIndex === idx;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative group cursor-default"
                >
                  <div className="flex flex-col items-center text-center space-y-6">
                    {/* Node Circle */}
                    <div className="relative">
                      {/* Outer Pulse */}
                      <div className={`absolute -inset-2 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-electric to-neon-cyan -z-10`} />

                      {/* Core circle */}
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-dark-surface border border-white/5 shadow-lg group-hover:border-electric/50 transition-all duration-300">
                        <IconComponent className="h-7 w-7 text-zinc-400 group-hover:text-neon-cyan transition-colors duration-300" />
                        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-zinc-400 group-hover:bg-electric group-hover:text-white transition-all duration-300">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Content Glass Panel */}
                    <div className="w-full p-5 rounded-2xl border border-white/5 bg-white/[0.01] group-hover:bg-white/[0.03] group-hover:border-white/10 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                      <h3 className="text-base font-bold text-white group-hover:text-electric transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                        {step.desc}
                      </p>

                      {/* Detail micro-reveal container */}
                      <div className={`mt-4 pt-4 border-t border-white/5 text-[11px] text-zinc-500 italic leading-snug transition-all duration-300 ${
                        isHovered ? "opacity-100 max-h-[100px]" : "opacity-0 max-h-0 overflow-hidden"
                      }`}>
                        {step.detail}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
