"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative z-10 py-32 bg-midnight overflow-hidden">
      {/* Moving background light beams/orbs */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/10 blur-[130px] animate-pulse-glow" />
      <div className="absolute bottom-0 left-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-neon-cyan/5 blur-[100px]" />

      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Glow-bordered card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[40px] border border-white/10 bg-gradient-to-b from-dark-surface to-midnight p-8 sm:p-16 text-center space-y-8 overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
        >
          {/* Subtle light streak top border */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Floating tiny particles in card background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan justify-center mx-auto">
              <Sparkles className="h-3.5 w-3.5 text-neon-cyan animate-spin-slow" />
              <span>Premium Convenience</span>
            </div>
            
            <h2 className="text-3xl sm:text-6xl font-black tracking-tight text-white leading-tight">
              Never Wash Your <br />
              Car Again.
            </h2>
            
            <p className="text-sm sm:text-lg text-zinc-400 max-w-md mx-auto">
              We'll handle it every morning. Join thousands of luxury vehicle owners who wake up to a pristine car every single day.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#how-it-works"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-electric px-8 py-4 text-base font-semibold text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Get Started Now</span>
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <p className="text-xs text-zinc-500">
            Cancel or pause anytime &bull; Doorstep delivery &bull; 100% scratch-free guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
}
