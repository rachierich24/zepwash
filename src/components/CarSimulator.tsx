"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Sliders, CheckCircle, Sparkles } from "lucide-react";

export default function CarSimulator() {
  const [sliderVal, setSliderVal] = useState(50); // 0 = Dirty, 100 = Clean
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderVal(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const stopDrag = () => setIsDragging(false);
    window.addEventListener("mouseup", stopDrag);
    return () => window.removeEventListener("mouseup", stopDrag);
  }, []);

  return (
    <section className="relative z-10 py-24 bg-midnight border-t border-white/5">
      {/* Decorative background glows */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/20 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan">
            <Sliders className="h-3 w-3" />
            <span>Interactive Clean Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience the Transformation
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Drag the slider to see how our eco-wash detailing technology removes road dirt to restore a protective high-gloss shine.
          </p>
        </div>

        {/* Visual Container */}
        <div className="relative select-none">
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={handleMouseDown}
            className="relative w-full h-[220px] sm:h-[380px] md:h-[440px] rounded-3xl border border-white/10 bg-[#070b14] overflow-hidden cursor-ew-resize shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            {/* Ambient lighting glows inside screen */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute -top-40 left-1/4 h-[300px] w-[300px] rounded-full bg-electric/10 blur-[100px] pointer-events-none" />

            {/* 1. DIRTY SIDE (Background vector) */}
            <div className="absolute inset-0 w-full h-full p-8 flex items-center justify-center bg-[#070b14]">
              {/* Outer shadow / environment */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(90,80,69,0.08)_0%,transparent_70%)]" />
              
              {/* High-Fidelity Dirty Car Vector */}
              <svg className="w-[85%] h-auto opacity-70 filter saturate-[0.6] brightness-[0.7]" viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Rear Wheel (Dirty) */}
                <circle cx="200" cy="220" r="45" fill="#151311" stroke="#2b241e" strokeWidth="6" />
                <circle cx="200" cy="220" r="28" fill="#241e19" />
                <path d="M200 175 L200 265 M155 220 L245 220" stroke="#3d3329" strokeWidth="2.5" />

                {/* Front Wheel (Dirty) */}
                <circle cx="600" cy="220" r="45" fill="#151311" stroke="#2b241e" strokeWidth="6" />
                <circle cx="600" cy="220" r="28" fill="#241e19" />
                <path d="M600 175 L600 265 M555 220 L645 220" stroke="#3d3329" strokeWidth="2.5" />

                {/* Car Silhouette (Dull Matte Greyish-Brown Paint) */}
                <path d="M100 220 C100 220 90 200 110 170 C130 140 180 130 220 120 C260 110 330 70 420 70 C510 70 650 90 680 120 C710 150 720 180 720 220 L660 220 C660 190 630 170 600 170 C570 170 540 190 540 220 L260 220 C260 190 230 170 200 170 C170 170 140 190 140 220 Z" fill="#4a423a" />
                
                {/* Windshield Windows (Dusty Glass) */}
                <path d="M320 120 L420 82 L520 82 L580 120 Z" fill="#241e19" opacity="0.9" />
                
                {/* Detailed Dirt splatters overlays */}
                <path d="M120 195 Q170 150 250 175 T350 205" stroke="#362f27" strokeWidth="16" strokeLinecap="round" opacity="0.85" />
                <path d="M510 185 Q570 140 650 180" stroke="#2e2821" strokeWidth="18" strokeLinecap="round" opacity="0.8" />
                <circle cx="340" cy="145" r="14" fill="#2e2821" opacity="0.75" />
                <circle cx="480" cy="135" r="18" fill="#362f27" opacity="0.7" />
              </svg>
            </div>

            {/* 2. CLEAN SIDE (Foreground vector with clip-path) */}
            <div
              className="absolute inset-0 w-full h-full p-8 flex items-center justify-center bg-[#050816] pointer-events-none"
              style={{
                clipPath: `polygon(0 0, ${sliderVal}% 0, ${sliderVal}% 100%, 0 100%)`,
              }}
            >
              {/* Outer glow environment */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12)_0%,transparent_70%)]" />

              {/* High-Fidelity Clean Car Vector */}
              <svg className="w-[85%] h-auto drop-shadow-[0_12px_40px_rgba(37,99,235,0.3)]" viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Ground reflection bar */}
                <line x1="80" y1="222" x2="720" y2="222" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="2" />

                {/* Rear Wheel (Polished Rim) */}
                <circle cx="200" cy="220" r="45" fill="#090a0f" stroke="#1d4ed8" strokeWidth="4" />
                <circle cx="200" cy="220" r="32" fill="#2563eb" opacity="0.15" />
                <circle cx="200" cy="220" r="18" fill="#e4e4e7" />
                <path d="M200 175 L200 265 M155 220 L245 220 M168 188 L232 252 M168 252 L232 188" stroke="#a1a1aa" strokeWidth="2.5" />

                {/* Front Wheel (Polished Rim) */}
                <circle cx="600" cy="220" r="45" fill="#090a0f" stroke="#1d4ed8" strokeWidth="4" />
                <circle cx="600" cy="220" r="32" fill="#2563eb" opacity="0.15" />
                <circle cx="600" cy="220" r="18" fill="#e4e4e7" />
                <path d="M600 175 L600 265 M555 220 L645 220 M568 188 L632 252 M568 252 L632 188" stroke="#a1a1aa" strokeWidth="2.5" />

                {/* Car Silhouette (Electric Blue Gloss Paint with Gradient) */}
                <path d="M100 220 C100 220 90 200 110 170 C130 140 180 130 220 120 C260 110 330 70 420 70 C510 70 650 90 680 120 C710 150 720 180 720 220 L660 220 C660 190 630 170 600 170 C570 170 540 190 540 220 L260 220 C260 190 230 170 200 170 C170 170 140 190 140 220 Z" fill="url(#glossyBluePaint)" />
                <path d="M100 220 C100 220 90 200 110 170 C130 140 180 130 220 120 C260 110 330 70 420 70 C510 70 650 90 680 120 C710 150 720 180 720 220 L660 220 C660 190 630 170 600 170 C570 170 540 190 540 220 L260 220 C260 190 230 170 200 170 C170 170 140 190 140 220 Z" fill="url(#bodyShine)" style={{ mixBlendMode: "overlay" }} />
                
                {/* Windshield Windows (Tinted glass with reflection lines) */}
                <path d="M320 120 L420 82 L520 82 L580 120 Z" fill="url(#windowGradient)" opacity="0.95" />
                
                {/* Windshield glass reflection streaks */}
                <path d="M430 87 L480 87 L440 116 L390 116 Z" fill="rgba(255,255,255,0.08)" />
                <path d="M495 87 L525 87 L560 116 L530 116 Z" fill="rgba(255,255,255,0.06)" />

                {/* Dynamic LED light guides */}
                <path d="M102 180 Q112 170 132 168" stroke="#3b82f6" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M685 130 Q700 140 708 165" stroke="#ff0044" strokeWidth="3.5" strokeLinecap="round" />

                {/* Shine Sparkles vectors */}
                <g opacity={sliderVal > 75 ? "1" : "0.3"}>
                  <path d="M250 80 L253 88 L261 91 L253 94 L250 102 L247 94 L239 91 L247 88 Z" fill="#60a5fa" />
                  <path d="M480 50 L482 55 L487 57 L482 59 L480 64 L478 59 L473 57 L478 55 Z" fill="#ffffff" />
                  <path d="M640 100 L642 105 L647 107 L642 109 L640 114 L638 109 L633 107 L638 105 Z" fill="#3b82f6" />
                </g>

                {/* SVG Definitions */}
                <defs>
                  {/* Paint Shader simulation */}
                  <linearGradient id="glossyBluePaint" x1="100" y1="70" x2="720" y2="220" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="25%" stopColor="#1d4ed8" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="75%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>

                  {/* Specular body shine reflection */}
                  <linearGradient id="bodyShine" x1={100 + (sliderVal * 5.5)} y1="70" x2={250 + (sliderVal * 5.5)} y2="220" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
                    <stop offset="35%" stopColor="rgba(255, 255, 255, 0)" />
                    <stop offset="50%" stopColor="rgba(255, 255, 255, 0.22)" />
                    <stop offset="65%" stopColor="rgba(255, 255, 255, 0)" />
                    <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                  </linearGradient>

                  {/* Glass reflections */}
                  <linearGradient id="windowGradient" x1="320" y1="82" x2="580" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0a1224" />
                    <stop offset="50%" stopColor="#1e40af" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#050a14" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* 3. NEON SEPARATOR SLIDER LINE */}
            <div
              className="absolute top-0 bottom-0 w-[2.5px] bg-gradient-to-b from-electric via-neon-cyan to-electric shadow-[0_0_15px_rgba(59,130,246,0.8)] z-20 pointer-events-none"
              style={{ left: `${sliderVal}%` }}
            >
              {/* Spray / Detail Bubbles tracking separator */}
              {isDragging && [...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-white/80"
                  initial={{ 
                    x: 0, 
                    y: `${15 + i * 14}%`, 
                    scale: 0.5, 
                    opacity: 0.8 
                  }}
                  animate={{ 
                    x: i % 2 === 0 ? [0, 12, 18] : [0, -12, -18], 
                    y: [`${15 + i * 14}%`, `${15 + i * 14 - 3}%`, `${15 + i * 14 - 5}%`],
                    scale: [0.5, 1.2, 0], 
                    opacity: [0.8, 1, 0] 
                  }}
                  transition={{ 
                    duration: 0.8, 
                    repeat: Infinity, 
                    delay: i * 0.12, 
                    ease: "easeOut" 
                  }}
                  style={{
                    width: i % 2 === 0 ? "5px" : "3px",
                    height: i % 2 === 0 ? "5px" : "3px",
                    filter: "blur(0.5px)",
                    boxShadow: "0 0 8px rgba(255, 255, 255, 0.8)"
                  }}
                />
              ))}

              {/* Circular Slider Thumb */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-midnight border border-electric shadow-[0_0_12px_rgba(37,99,235,0.7)] z-30">
                <Sparkles className="h-4 w-4 text-neon-cyan animate-pulse" />
              </div>
            </div>

            {/* 4. WATER DROPLETS SPLASH GRADIENT */}
            {isDragging && (
              <div
                className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent to-neon-cyan/20 blur-md z-10 pointer-events-none"
                style={{ left: `calc(${sliderVal}% - 128px)` }}
              />
            )}
          </div>

          {/* Value Tags */}
          <div className="mt-4 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-zinc-500 px-2">
            <span className={sliderVal < 30 ? "text-amber-500 font-bold" : ""}>
              0% Dirty (Before Wash)
            </span>
            <span className="text-zinc-400 bg-white/5 border border-white/5 rounded-full px-3 py-1">
              Transformation: {Math.round(sliderVal)}% Cleaned
            </span>
            <span className={`flex items-center gap-1.5 ${sliderVal > 90 ? "text-emerald-400 font-bold" : ""}`}>
              {sliderVal > 95 && <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />}
              100% Sparkle Detail
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
