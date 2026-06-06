"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, Camera, UserCheck, CreditCard, MessageSquare, HeartHandshake, Sparkles } from "lucide-react";

interface Feature {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  color: string;
}

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use scroll-driven animations for subtle parallax offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Alternating floating speeds
  const yOffsetOdd = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yOffsetEven = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const features: Feature[] = [
    {
      id: "wash",
      title: "Daily Scheduled Wash",
      desc: "Wake up to a pristine vehicle every day. Our cleaners arrive on a reliable morning schedule, cleaning your car before you leave.",
      icon: Calendar,
      tag: "Operations",
      color: "from-blue-500 to-indigo-500",
    },
    {
      id: "proof",
      title: "High-Res Photo Proof",
      desc: "Total transparency. Your dashboard is updated daily with before and after photos so you can inspect quality anywhere, anytime.",
      icon: Camera,
      tag: "Verification",
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: "attendance",
      title: "Attendance Tracking",
      desc: "Detailed wash logs, check-ins, and GPS coordinates showing exactly when and where your car was cleaned each day.",
      icon: UserCheck,
      tag: "Transparency",
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: "subscription",
      title: "Flexible Subscription",
      desc: "Pause for vacations, modify wash schedules, update vehicles, or change packages directly through our automated dashboard.",
      icon: CreditCard,
      tag: "Billing",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "complaints",
      title: "One-Click Escalations",
      desc: "Quality mismatch? Trigger an instant dispute. Our regional supervisors audit issues within 1 hour to resolve complaints.",
      icon: MessageSquare,
      tag: "Escalation",
      color: "from-pink-500 to-red-500",
    },
    {
      id: "support",
      title: "24/7 Priority Support",
      desc: "A dedicated vehicle care support agent is always on stand-by to assist with billing, reschedules, or cleaner reassignments.",
      icon: HeartHandshake,
      tag: "Support",
      color: "from-blue-600 to-teal-500",
    },
  ];

  return (
    <section id="features" ref={containerRef} className="relative z-10 py-32 bg-midnight">
      {/* Background radial glows */}
      <div className="absolute top-1/4 right-0 -z-10 h-[450px] w-[450px] rounded-full bg-electric/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 -z-10 h-[450px] w-[450px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-24">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan">
              <Sparkles className="h-3 w-3" />
              <span>Full Detailing Suites</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Designed For High-Trust Vehicle Care
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Unlike local unregulated washing providers, ZepWash integrates automated, enterprise-grade logistics and auditing for every single cleaning.
          </p>
        </div>

        {/* Floating alternating list grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            // Apply different parallax motion based on column placement
            const isOdd = idx % 2 === 0;
            const yTransform = isOdd ? yOffsetOdd : yOffsetEven;

            return (
              <motion.div
                key={feature.id}
                style={{ y: yTransform }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                className="group relative"
              >
                {/* Visual Glass Box */}
                <div className="h-full flex flex-col justify-between p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02),0_15px_35px_rgba(0,0,0,0.3)] hover:-translate-y-1">
                  
                  {/* Top content */}
                  <div className="space-y-6">
                    {/* Header: Tag + Icon */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-wider uppercase text-zinc-500 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md">
                        {feature.tag}
                      </span>
                      {/* Stylized Icon glow */}
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} p-0.5 shadow-md`}>
                        <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-midnight">
                          <IconComponent className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Feature text */}
                    <div className="space-y-2.5">
                      <h3 className="text-lg font-bold text-white group-hover:text-electric transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </div>

                  {/* Bottom micro-interaction trigger (hover arrow) */}
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-zinc-500 group-hover:text-neon-cyan transition-colors">
                      Learn Service Protocols
                    </span>
                    <svg
                      className="h-4 w-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
