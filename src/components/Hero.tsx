"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Sparkles } from "lucide-react";

export default function Hero() {
  const words = ["Spotless", "Perfect", "Protected", "Shining", "Flawless"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typewriter / rewriting word effect with blinking cursor
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000); // hold for 2s
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 60 : 120); // deletion is faster than typing

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  return (
    <section className="relative z-10 overflow-hidden pt-36 pb-24 lg:pt-48 lg:pb-36 flex flex-col items-center justify-center min-h-[85vh]">
      {/* Background radial glows */}
      <div className="absolute top-10 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-electric/10 blur-[160px] pointer-events-none" />
      <div className="absolute top-40 right-10 -z-10 h-[400px] w-[400px] rounded-full bg-neon-cyan/5 blur-[130px] pointer-events-none" />

      {/* Grid background pattern */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center space-y-10">
        
        {/* Trusted Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/5 px-4.5 py-1.5 text-xs font-semibold tracking-wide text-neon-cyan backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Doorstep Subscription Redefined</span>
        </motion.div>

        {/* Massive Headline with Typewriter Rewrite */}
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl lg:text-[90px] font-black tracking-tight text-white leading-[1.05]"
          >
            Your Car. <br className="sm:hidden" />
            <span className="text-shine bg-gradient-to-r from-white via-white to-blue-500">
              {words[index].substring(0, subIndex)}
            </span>
            <span className="text-electric font-light animate-[pulse_1s_infinite]">|</span> <br />
            Every Morning.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl text-base sm:text-xl text-zinc-400 leading-relaxed"
          >
            Daily professional car cleaning at your doorstep with photo proof,
            attendance logs, and seamless subscription management.
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#how-it-works"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-electric px-8 py-4 text-base font-semibold text-white shadow-lg shadow-electric/25 hover:shadow-electric/40 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>See How It Works</span>
            <ArrowRight className="h-5 w-5" />
          </a>

          <a
            href="#app-showcase"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] px-8 py-4 text-base font-semibold text-white transition-all duration-200"
          >
            <Play className="h-4 w-4 fill-white text-white" />
            <span>Watch Demo</span>
          </a>
        </motion.div>

        {/* Centered Trust Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="pt-10 border-t border-white/5 flex flex-wrap items-center justify-center gap-10 sm:gap-16 max-w-xl mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              <div className="h-8 w-8 rounded-full border border-midnight bg-zinc-800 flex items-center justify-center text-[10px] font-bold">JD</div>
              <div className="h-8 w-8 rounded-full border border-midnight bg-zinc-700 flex items-center justify-center text-[10px] font-bold">SK</div>
              <div className="h-8 w-8 rounded-full border border-midnight bg-zinc-600 flex items-center justify-center text-[10px] font-bold">AS</div>
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">50,000+</div>
              <div className="text-[11px] text-zinc-500">Washes Completed</div>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden sm:block" />

          <div className="space-y-0.5 text-left">
            <div className="flex items-center gap-1">
              <div className="flex text-amber-500">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
              <span className="text-sm font-bold text-white">4.9★</span>
            </div>
            <div className="text-[11px] text-zinc-500">Customer Rating</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
