"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  CheckCircle, 
  XCircle, 
  MapPin, 
  Camera, 
  Phone, 
  Calendar, 
  AlertTriangle, 
  Search, 
  User, 
  ChevronRight, 
  ArrowLeft,
  Sparkles,
  ChevronDown
} from "lucide-react";

type ScreenType = "cleaner" | "customer" | "plans" | "complaint" | "history";

export default function AppPreview() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>("customer");

  const cardRef = useRef<HTMLDivElement>(null);
  
  // Motion values for tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth spring settings for high-end luxury feel
  const springConfig = { damping: 40, stiffness: 180, mass: 0.8 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);
  
  // Specs for dynamic specular glare overlay reflection
  const glareBackground = useTransform(
    [x, y],
    ([currX, currY]) => {
      const px = ((currX as number) + 0.5) * 100;
      const py = ((currY as number) + 0.5) * 100;
      return `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.2) 0%, transparent 60%)`;
    }
  );
  
  const glareOpacity = useSpring(useTransform(x, (val) => Math.abs(val) * 0.4 + 0.1), springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    
    // Normalize values between -0.5 and 0.5
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const screens = [
    { id: "cleaner", title: "Cleaner Portal", desc: "Technician task checklist, license plate searches, and proof uploads." },
    { id: "customer", title: "Customer Hub", desc: "Assigned expert details, direct calls, and monthly cleaned/missed stats." },
    { id: "plans", title: "Plan Selector", desc: "Local service check and car-category subscriptions." },
    { id: "history", title: "Verification History", desc: "Washing audit feed with date pickers and photo records." },
    { id: "complaint", title: "Complaint Manager", desc: "Instant issue reporting with photo attachments." }
  ];

  return (
    <section id="app-showcase" className="relative z-10 py-32 bg-midnight/80 border-t border-white/5 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -z-10 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-electric/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-neon-cyan/5 blur-[110px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text & Interactive Navigation */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-electric/25 bg-electric/5 px-3 py-1 text-xs font-semibold tracking-wide text-neon-cyan">
              <Sparkles className="h-3 w-3" />
              <span>Actual Application Demo</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Experience the Real Application Flow
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Explore the actual user interfaces and workflows built for our washing technicians and subscription customers.
              </p>
            </div>

            {/* Interactive Screen Selector Buttons */}
            <div className="flex flex-col gap-3 max-w-md mx-auto lg:mx-0">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => setActiveScreen(screen.id as ScreenType)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 ${
                    activeScreen === screen.id
                      ? "bg-white/[0.04] border-electric/30 shadow-[0_4px_20px_rgba(37,99,235,0.1)]"
                      : "bg-transparent border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className={`text-sm font-bold block ${activeScreen === screen.id ? "text-white" : "text-zinc-400"}`}>
                        {screen.title}
                      </span>
                      <span className="text-xs text-zinc-500 mt-1 block leading-normal">
                        {screen.desc}
                      </span>
                    </div>
                    {activeScreen === screen.id && (
                      <motion.div layoutId="app-screen-dot" className="h-2 w-2 rounded-full bg-neon-cyan shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Mobile Phone Showcase Column */}
          <div className="lg:col-span-7 flex items-center justify-center relative">
            
            {/* Ambient backlight shadow */}
            <div className="absolute inset-0 bg-radial-gradient from-electric/10 to-transparent blur-[80px] pointer-events-none -z-10" />

            {/* High-Fidelity Phone Frame Container */}
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-[300px] h-[610px] sm:w-[330px] sm:h-[660px] rounded-[52px] border-4 border-zinc-800 bg-[#000] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden select-none will-change-transform"
            >
              {/* Dynamic Specular Glare Reflection overlay */}
              <motion.div
                className="absolute inset-0 pointer-events-none z-30 mix-blend-overlay"
                style={{
                  background: glareBackground,
                  opacity: glareOpacity,
                }}
              />
              
              {/* Speaker Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-2xl z-40 flex items-center justify-center">
                <div className="h-1.5 w-10 bg-zinc-800 rounded-full" />
              </div>

              {/* Dynamic Screen Viewport */}
              <div className="relative w-full h-full rounded-[40px] bg-[#f8f9fa] text-zinc-900 overflow-hidden flex flex-col p-4 pt-8 text-[11px] font-sans">
                
                <AnimatePresence mode="wait">

                  {/* 1. CLEANER PORTAL */}
                  {activeScreen === "cleaner" && (
                    <motion.div
                      key="cleaner"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col gap-3"
                    >
                      <div>
                        <h4 className="text-[18px] font-extrabold text-zinc-950">Today's Tasks</h4>
                        <p className="text-[10px] text-zinc-500 font-semibold mt-0.5">Monday, 9 Mar 2026</p>
                      </div>

                      {/* Search Bar */}
                      <div className="relative flex items-center">
                        <Search className="absolute left-3 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          disabled
                          placeholder="Search by plate number..."
                          className="w-full bg-white border border-zinc-200/80 rounded-xl py-2 pl-9 pr-3 text-[10px] text-zinc-800 shadow-sm focus:outline-none"
                        />
                      </div>

                      {/* Task List */}
                      <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wide flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            Pending (4)
                          </p>
                          
                          {[
                            { plate: "XY1000", car: "Honda City" },
                            { plate: "XY2000", car: "jsjaka" },
                            { plate: "XY3000", car: "tata motor" },
                            { plate: "XY4000", car: "ghjivx" },
                          ].map((task) => (
                            <div key={task.plate} className="bg-white border border-zinc-150 rounded-xl p-3 flex items-center justify-between shadow-sm">
                              <div className="flex items-center gap-2.5">
                                <div className="h-8.5 w-8.5 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                                  <svg className="h-4 w-4 text-blue-600 fill-current" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1s.67-1 1-1 1.5.67 1.5 1-.67 1-1.5 1zm11 0c-.83 0-1.5-.67-1.5-1s.67-1 1-1 1.5.67 1.5 1-.67 1-1.5 1z" /></svg>
                                </div>
                                <div>
                                  <p className="font-extrabold text-zinc-900 text-xs">{task.plate}</p>
                                  <p className="text-[9px] text-zinc-400 font-medium">{task.car}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 text-zinc-400">
                                <Camera className="h-4 w-4 text-blue-500" />
                                <ChevronRight className="h-4 w-4" />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-1.5 pt-2">
                          <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wide flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Completed (1)
                          </p>
                          <div className="bg-white border border-zinc-150 rounded-xl p-3 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-2.5">
                              <div className="h-8.5 w-8.5 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
                                <CheckCircle className="h-4 w-4 text-emerald-500" />
                              </div>
                              <div>
                                <p className="font-extrabold text-zinc-900 text-xs">AB1234</p>
                                <p className="text-[9px] text-zinc-400 font-medium">bsnfhej</p>
                              </div>
                            </div>
                            <span className="text-[9px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-md">Done</span>
                          </div>
                        </div>
                      </div>

                      {/* Tab footer emulation */}
                      <div className="border-t border-zinc-200/80 -mx-4 -mb-4 bg-white p-2.5 flex justify-around text-zinc-400 font-bold text-[9px] shadow-lg">
                        <div className="text-blue-600 flex flex-col items-center gap-0.5">
                          <CheckCircle className="h-4.5 w-4.5" />
                          <span>Tasks</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <Calendar className="h-4.5 w-4.5" />
                          <span>Leave</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <User className="h-4.5 w-4.5" />
                          <span>Profile</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 2. CUSTOMER HUB */}
                  {activeScreen === "customer" && (
                    <motion.div
                      key="customer"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col gap-3 text-zinc-800"
                    >
                      {/* Nav header */}
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                        <span className="text-base font-black tracking-tight text-zinc-900">ZepWash</span>
                        <div className="h-6.5 w-6.5 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200">
                          <User className="h-3.5 w-3.5 text-zinc-600" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-[18px] font-black text-zinc-950">Welcome back!</h4>
                        <p className="text-[10px] text-zinc-500 font-medium">Manage your car wash subscription</p>
                      </div>

                      {/* Active subscription card */}
                      <div className="p-3.5 rounded-2xl bg-white border border-zinc-150 shadow-sm space-y-2 relative">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Active Subscription
                          </span>
                          <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-extrabold text-zinc-900 leading-tight">Monthly Plan - Hatchback</p>
                          <p className="text-[9px] text-zinc-500 font-semibold">bsnfhej &bull; AB1234</p>
                        </div>
                        <p className="text-[8px] text-zinc-400 font-mono">ID: VSKgAlQhZIFqcIMWN7vE</p>
                      </div>

                      {/* Cleaner Expert Assigned */}
                      <div className="p-3.5 rounded-2xl bg-white border border-zinc-150 shadow-sm space-y-2.5">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Your Car Wash Expert</span>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                              S
                            </div>
                            <div>
                              <p className="font-extrabold text-zinc-900 text-xs">Suresh Babu</p>
                              <p className="text-[9px] text-zinc-400 font-medium">+91 98765 43211</p>
                            </div>
                          </div>
                          <button className="h-8 w-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-500 shadow-sm">
                            <Phone className="h-3.5 w-3.5 fill-current" />
                          </button>
                        </div>
                      </div>

                      {/* Clean/Missed statistics */}
                      <div className="p-3.5 rounded-2xl bg-white border border-zinc-150 shadow-sm space-y-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">This Month</span>
                        <div className="grid grid-cols-2 gap-3.5">
                          <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-2.5 text-center flex flex-col items-center justify-center">
                            <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                            <span className="text-lg font-black text-emerald-600 mt-1">0</span>
                            <span className="text-[8px] font-bold text-emerald-500 mt-0.5">Cleaned</span>
                          </div>
                          <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-2.5 text-center flex flex-col items-center justify-center">
                            <XCircle className="h-4.5 w-4.5 text-rose-500" />
                            <span className="text-lg font-black text-rose-600 mt-1">0</span>
                            <span className="text-[8px] font-bold text-rose-500 mt-0.5">Missed</span>
                          </div>
                        </div>
                      </div>

                      {/* Next Billing */}
                      <div className="p-3 rounded-2xl bg-blue-50/30 border border-blue-100/60 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4.5 w-4.5 text-blue-600" />
                          <div>
                            <span className="text-[8px] text-zinc-400 block font-semibold">Next Billing</span>
                            <span className="text-[11px] font-extrabold text-blue-700">29 days away</span>
                          </div>
                        </div>
                        <span className="text-[8px] text-zinc-400 font-semibold">07 Apr 2026</span>
                      </div>

                      {/* Bottom navigation */}
                      <div className="border-t border-zinc-200/80 -mx-4 -mb-4 bg-white p-2.5 flex justify-around text-zinc-400 font-bold text-[9px] mt-auto">
                        <div className="text-blue-600 flex flex-col items-center gap-0.5">
                          <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                          <span>Home</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <Calendar className="h-4.5 w-4.5" />
                          <span>Attendance</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <AlertTriangle className="h-4.5 w-4.5" />
                          <span>Complaints</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 3. SUBSCRIPTION PLANS */}
                  {activeScreen === "plans" && (
                    <motion.div
                      key="plans"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col gap-3 text-zinc-800"
                    >
                      {/* Nav header */}
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                        <span className="text-base font-black tracking-tight text-zinc-900">ZepWash</span>
                        <div className="h-6.5 w-6.5 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200">
                          <User className="h-3.5 w-3.5 text-zinc-600" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-[17px] font-black text-zinc-950">Welcome to ZepWash!</h4>
                        <p className="text-[10px] text-zinc-500 font-medium">Choose your subscription plan</p>
                      </div>

                      {/* Area banner */}
                      <div className="bg-blue-50 border border-blue-100 text-blue-700 p-2.5 rounded-xl flex items-center gap-1.5 font-bold">
                        <MapPin className="h-4 w-4 text-blue-500" />
                        <span>Service available in Rohini</span>
                      </div>

                      {/* Plans */}
                      <div className="flex-1 overflow-y-auto space-y-3 pr-0.5">
                        <div className="bg-white border border-zinc-150 rounded-2xl p-4 space-y-3.5 shadow-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-black text-zinc-900 flex items-center gap-1.5">
                              <svg className="h-4 w-4 text-blue-500 fill-current" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1s.67-1 1-1 1.5.67 1.5 1-.67 1-1.5 1zm11 0c-.83 0-1.5-.67-1.5-1s.67-1 1-1 1.5.67 1.5 1-.67 1-1.5 1z" /></svg>
                              Hatchback
                            </span>
                            <span className="text-[9px] text-zinc-400 font-bold">₹0/day</span>
                          </div>
                          
                          <div className="flex items-baseline gap-0.5">
                            <span className="text-2xl font-black text-blue-600">₹8</span>
                            <span className="text-zinc-400 font-semibold">/month</span>
                          </div>

                          <ul className="space-y-2.5">
                            {[
                              "Daily professional car wash",
                              "Doorstep service",
                              "Experienced staff",
                              "Photo proof of cleaning",
                            ].map((feat) => (
                              <li key={feat} className="flex items-center gap-1.5 text-[10px] text-zinc-600">
                                <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>

                          <button className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-center shadow-sm">
                            Subscribe Now
                          </button>
                        </div>

                        {/* Sedan teaser */}
                        <div className="bg-white border border-zinc-150 rounded-2xl p-4 shadow-sm opacity-60">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-black text-zinc-950 flex items-center gap-1.5">
                              <svg className="h-4 w-4 text-blue-500 fill-current" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1s.67-1 1-1 1.5.67 1.5 1-.67 1-1.5 1zm11 0c-.83 0-1.5-.67-1.5-1s.67-1 1-1 1.5.67 1.5 1-.67 1-1.5 1z" /></svg>
                              Sedan
                            </span>
                            <span className="text-[9px] text-zinc-400 font-bold">₹0/day</span>
                          </div>
                          <div className="flex items-baseline gap-0.5 mt-1">
                            <span className="text-xl font-black text-zinc-900">₹9</span>
                            <span className="text-zinc-400 font-semibold">/month</span>
                          </div>
                        </div>
                      </div>

                      {/* Bottom navigation */}
                      <div className="border-t border-zinc-200/80 -mx-4 -mb-4 bg-white p-2.5 flex justify-around text-zinc-400 font-bold text-[9px] mt-auto">
                        <div className="flex flex-col items-center gap-0.5">
                          <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                          <span>Home</span>
                        </div>
                        <div className="text-blue-600 flex flex-col items-center gap-0.5">
                          <Calendar className="h-4.5 w-4.5" />
                          <span>Attendance</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5">
                          <AlertTriangle className="h-4.5 w-4.5" />
                          <span>Complaints</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 4. COMPLAINT MANAGER */}
                  {activeScreen === "complaint" && (
                    <motion.div
                      key="complaint"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col gap-3 text-zinc-800"
                    >
                      {/* Nav header */}
                      <div className="flex items-center justify-between border-b border-zinc-150 pb-2">
                        <button className="text-zinc-600">
                          <ArrowLeft className="h-4.5 w-4.5" />
                        </button>
                        <span className="text-xs font-bold text-zinc-900">Create Complaint</span>
                        <div className="w-4.5" />
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-[18px] font-black text-zinc-950">Report an Issue</h4>
                        <p className="text-[10px] text-zinc-500 font-medium">We'll resolve your issue as soon as possible.</p>
                      </div>

                      {/* Dropdown Input */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">Category</label>
                        <div className="w-full bg-white border border-zinc-200 rounded-xl p-3 flex justify-between items-center shadow-sm">
                          <span className="font-semibold text-zinc-800 text-xs">Missed Cleaning</span>
                          <ChevronDown className="h-4 w-4 text-zinc-400" />
                        </div>
                      </div>

                      {/* Description Area */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">Description</label>
                        </div>
                        <div className="relative border-2 border-blue-500 rounded-xl bg-white p-3 shadow-sm min-h-[75px]">
                          <span className="absolute top-1 left-2 bg-white px-1 text-[8px] font-bold text-blue-500 -translate-y-2.5">Description</span>
                          <span className="text-xs text-zinc-800 font-medium">dikkat hai</span>
                        </div>
                      </div>

                      {/* Photo Upload Preview */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">Attach Photo (Optional)</label>
                        <div className="relative rounded-xl border border-zinc-200 overflow-hidden h-24 shadow-inner flex items-end justify-start p-2">
                          <div className="absolute inset-0 bg-zinc-100 bg-gradient-to-t from-black/50 to-transparent z-10" />
                          <div className="absolute top-1.5 right-1.5 h-4.5 w-4.5 rounded-full bg-black/60 flex items-center justify-center z-20 text-white border border-white/10">
                            &times;
                          </div>
                          {/* sunset sunset outline graphic placeholder */}
                          <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 via-rose-100 to-amber-100" />
                          <span className="relative z-20 text-[8px] font-bold text-white tracking-wide drop-shadow-sm">Selected Photo</span>
                        </div>
                      </div>

                      {/* Submit */}
                      <button className="w-full py-2.5 rounded-xl bg-zinc-100 text-zinc-400 font-bold border border-zinc-200 text-center shadow-sm mt-auto">
                        Submit Complaint
                      </button>
                    </motion.div>
                  )}

                  {/* 5. VERIFICATION HISTORY */}
                  {activeScreen === "history" && (
                    <motion.div
                      key="history"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col gap-3 text-zinc-800"
                    >
                      {/* Nav header */}
                      <div className="flex items-center justify-between border-b border-zinc-150 pb-2">
                        <button className="text-zinc-600">
                          <ArrowLeft className="h-4.5 w-4.5" />
                        </button>
                        <span className="text-xs font-bold text-zinc-900">Cleaning History</span>
                        <div className="w-4.5" />
                      </div>

                      {/* Date Picker Carousel */}
                      <div className="flex gap-2 justify-between items-center py-1 overflow-x-auto">
                        {[
                          { day: "Fri", num: "6" },
                          { day: "Sat", num: "7" },
                          { day: "Sun", num: "8" },
                          { day: "Mon", num: "9", active: true },
                          { day: "Tue", num: "10" }
                        ].map((d) => (
                          <div
                            key={d.num}
                            className={`flex flex-col items-center justify-center py-2 px-3.5 rounded-2xl border transition-all ${
                              d.active 
                                ? "bg-blue-600 border-blue-600 text-white font-bold shadow-md"
                                : "bg-white border-zinc-200 text-zinc-600"
                            }`}
                          >
                            <span className="text-[7px] uppercase tracking-wider font-bold opacity-80">{d.day}</span>
                            <span className="text-xs font-black mt-0.5">{d.num}</span>
                          </div>
                        ))}
                      </div>

                      {/* Status Completed banner */}
                      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-3">
                        <div className="h-7 w-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0">
                          <CheckCircle className="h-4 w-4" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-emerald-700 font-extrabold text-xs">Completed</p>
                          <p className="text-[8px] text-zinc-400 font-semibold">Finished at 11:50 PM</p>
                        </div>
                      </div>

                      {/* Service Proof Photo */}
                      <div className="space-y-1.5 flex-1 flex flex-col">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">Service Proof</span>
                        <div className="relative flex-1 rounded-2xl bg-zinc-900 border border-zinc-200 overflow-hidden flex flex-col justify-end p-2.5">
                          {/* Simulated verified photo content */}
                          <div className="absolute inset-0 bg-slate-900" />
                          {/* highlights and shadows */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                          
                          {/* Inner mini graphics replicating the checkin verification photo */}
                          <div className="absolute inset-0 flex items-center justify-center p-3 opacity-30">
                            <svg className="w-[60%] h-auto text-white fill-current" viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z" /></svg>
                          </div>

                          {/* Completed timestamp overlay badge */}
                          <div className="relative z-20 flex items-center justify-between">
                            <div>
                              <span className="text-[7px] bg-emerald-500 text-white font-extrabold tracking-wider px-1.5 py-0.5 rounded uppercase">Verified</span>
                              <span className="text-[8px] text-zinc-300 block font-bold mt-1">Windshield check-in photo</span>
                            </div>
                            <span className="text-[8px] text-zinc-400 font-semibold">Live GPS verified</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>

              </div>
            </motion.div>

            {/* FLOATING DECORATIONS */}
            <div className="absolute -left-12 bottom-12 rounded-2xl glass-panel p-3 border border-white/10 max-w-[170px] shadow-2xl hidden sm:flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-white block">Audit Sign-off</span>
                <span className="text-[8px] text-zinc-400">Tyres glazed & wiped down</span>
              </div>
            </div>

            <div className="absolute -right-8 top-16 rounded-2xl glass-panel p-3 border border-white/10 max-w-[150px] shadow-2xl hidden sm:flex items-center gap-2">
              <Camera className="h-5 w-5 text-blue-400 shrink-0 animate-pulse" />
              <div>
                <span className="text-[10px] font-bold text-white block">Visual Records</span>
                <span className="text-[8px] text-zinc-400">High-res proof uploads</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
