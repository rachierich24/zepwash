"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      q: "How does waterless cleaning prevent scratches on my car paint?",
      a: "Our technicians use a premium polymer-based waterless cleaning agent that encapsulates dirt and lifts it away from the surface. We pair this with specialized ultra-plush microfiber towels, wiping in single-directional passes to completely prevent the swirl marks and micro-scratches caused by traditional dusty cotton rags or bucket washes."
    },
    {
      q: "What happens if it rains in the morning?",
      a: "If it rains heavily during your washing hours, our technicians pivot to cleaning only the car interior (if accessible) and glass, or reschedule the wash. All missed or rain-canceled washes are automatically logged in your app and credited back to your subscription billing cycle."
    },
    {
      q: "Do I need to be present or provide vehicle keys?",
      a: "No. Our doorstep car wash focuses primarily on the exterior body, wheels, and glass, which can be done right in your parking spot without keys. For interior vacuuming sessions included in your plan, you can schedule a convenient weekend/evening slot through the app when you are available."
    },
    {
      q: "What are your washing hours and timings?",
      a: "Washes are completed in the early morning between 4:30 AM and 7:30 AM. This guarantees that your vehicle is sparkling clean and dry by the time you leave for your morning commute."
    },
    {
      q: "How does the daily photo proof and check-in system work?",
      a: "When our cleaner arrives, they scan a unique sticker code on your windshield to check in, which registers their GPS location. Upon finishing the wash, they upload high-res 'before and after' photos directly to the app. You receive a push notification instantly, serving as your daily quality proof."
    },
    {
      q: "Can I pause my subscription if I go on vacation?",
      a: "Absolutely. You can toggle 'Vacation Mode' in the app with a single click. Select your start and end dates, and our cleaners will be notified to skip your vehicle. You won't be charged for any skipped washes during your vacation."
    }
  ];

  return (
    <section id="faq" className="relative z-10 py-24 bg-midnight border-t border-white/5">
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-electric/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan">
            <Sparkles className="h-3 w-3" />
            <span>Faq</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Have questions about operations, detailing, or billing? Find answers here.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/5 bg-white/[0.01] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-white pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 text-zinc-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-neon-cyan" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 border-t border-white/5 text-xs sm:text-sm text-zinc-400 leading-relaxed bg-black/10">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
