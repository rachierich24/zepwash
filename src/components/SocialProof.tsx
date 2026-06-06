"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  avatarInitials: string;
  role: string;
  rating: number;
  location: string;
  comment: string;
  vehicle: string;
}

export default function SocialProof() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Rachit Vij",
      avatarInitials: "RV",
      role: "Product Designer",
      rating: 5,
      location: "Gurugram, HR",
      comment: "Absolutely game-changing service. Before ZepWash, coordinating with local washers was a daily headache. Now I wake up, check my app to see the check-in photo proof, and drive a pristine BMW X5 to work.",
      vehicle: "BMW X5"
    },
    {
      id: 2,
      name: "Siddharth Sharma",
      avatarInitials: "SS",
      role: "VP of Engineering",
      rating: 5,
      location: "Bengaluru, KA",
      comment: "The photo proof and attendance features make all the difference. If they skip due to rain, it automatically halts billing or schedules a makeup. Extremely transparent platform, unlike anything else in India.",
      vehicle: "Tesla Model 3"
    },
    {
      id: 3,
      name: "Aanya Sen",
      avatarInitials: "AS",
      role: "Creative Director",
      rating: 5,
      location: "Mumbai, MH",
      comment: "I subscribed to their Elite detailing package for my Audi A4. The waterless cleaning keeps the paint completely scratch-free, and the tyre glaze they apply daily is top-tier professional grade.",
      vehicle: "Audi A4"
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="relative z-10 py-24 bg-midnight border-t border-white/5 overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/2 left-0 -z-10 h-[300px] w-[300px] rounded-full bg-electric/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-10 right-0 -z-10 h-[300px] w-[300px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan">
            <Sparkles className="h-3 w-3" />
            <span>Verified Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Trusted By Luxury Vehicle Owners
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[activeIndex].id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="p-8 sm:p-12 rounded-3xl border border-white/5 bg-white/[0.01] backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-8 relative overflow-hidden"
            >
              {/* Giant quote background logo */}
              <Quote className="absolute -right-4 -bottom-4 h-32 w-32 text-white/[0.02] pointer-events-none" />

              {/* Top Quote Icon */}
              <div className="flex items-center justify-between">
                <div className="flex text-amber-500 gap-0.5">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-zinc-500 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md">
                  Vehicle: {testimonials[activeIndex].vehicle}
                </span>
              </div>

              {/* Comment text */}
              <p className="text-base sm:text-xl text-zinc-200 leading-relaxed font-medium italic">
                "{testimonials[activeIndex].comment}"
              </p>

              {/* Customer Info profile */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                {/* Initials Avatar */}
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-electric to-neon-cyan p-0.5 shadow-md">
                  <div className="h-full w-full rounded-[14px] bg-midnight flex items-center justify-center font-bold text-sm text-white">
                    {testimonials[activeIndex].avatarInitials}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{testimonials[activeIndex].name}</h4>
                  <p className="text-xs text-zinc-500">{testimonials[activeIndex].role} &bull; {testimonials[activeIndex].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-all active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs font-semibold text-zinc-500 tracking-wide">
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-all active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
