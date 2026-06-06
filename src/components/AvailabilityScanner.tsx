"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldCheck, MapPin, Calendar, Sparkles, Loader2 } from "lucide-react";
import DecryptText from "./DecryptText";

interface LogEntry {
  text: string;
  delay: number;
}

export default function AvailabilityScanner() {
  const [plate, setPlate] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  const startScan = (demoPlate?: string) => {
    const activePlate = demoPlate || plate || "DL 3C AM 1234";
    setPlate(activePlate);
    setIsScanning(true);
    setProgress(0);
    setVisibleLogs([]);
    setShowResult(false);

    const logs: LogEntry[] = [
      { text: "Connecting to RTO State Database Node...", delay: 200 },
      { text: "LINK ESTABLISHED: Querying registration index...", delay: 800 },
      { text: "RECORD DECRYPTED: BMW X5 (Midnight Black, Sedan / SUV)", delay: 1400 },
      { text: "CROSS-REFERENCING GEOLOCATION: Sector Rohini, Delhi...", delay: 2000 },
      { text: "PARSING ACTIVE WASHER SLOT SCHEDULES...", delay: 2700 },
      { text: "OPTIMIZED Slot: 06:30 AM - Suresh Babu assigned.", delay: 3400 },
      { text: "ZepWash availability confirmed. Generating subscription terms...", delay: 4000 }
    ];

    logs.forEach((log) => {
      setTimeout(() => {
        setVisibleLogs((prev) => [...prev, log.text]);
      }, log.delay);
    });

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 45);

    setTimeout(() => {
      setIsScanning(false);
      setShowResult(true);
    }, 4600);
  };

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [visibleLogs]);

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      {/* Plate Input search panel */}
      <div className="p-4 rounded-2xl glass-panel border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
            <input
              type="text"
              value={plate}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
              placeholder="Enter License Plate (e.g. DL 3C AM 1234)"
              disabled={isScanning}
              className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-electric focus:bg-white/[0.04] transition-all rounded-xl py-3.5 pl-11 pr-4 text-sm font-semibold tracking-wider text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => startScan()}
              disabled={isScanning || !plate}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl bg-electric hover:bg-electric/90 active:scale-98 transition-all px-6 py-3.5 text-sm font-bold text-white shadow-lg disabled:opacity-50 disabled:pointer-events-none"
            >
              {isScanning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>Scanning...</span>
                </>
              ) : (
                <span>Scan Route</span>
              )}
            </button>
            
            <button
              onClick={() => startScan("DL 3C AM 1234")}
              disabled={isScanning}
              className="rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] transition-all px-4 py-3.5 text-sm font-semibold text-zinc-300"
            >
              Demo Scan
            </button>
          </div>
        </div>
      </div>

      {/* Terminal logs console */}
      {(isScanning || visibleLogs.length > 0) && (
        <div className="rounded-2xl border border-zinc-800 bg-black/90 p-5 font-mono text-[11px] leading-relaxed text-zinc-400 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8),0_20px_40px_rgba(0,0,0,0.6)] text-left select-none relative overflow-hidden">
          {/* Scan highlight mesh overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(59,130,246,0.02)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none" />
          
          <div className="flex items-center justify-between border-b border-zinc-900 pb-2.5 mb-3">
            <span className="text-zinc-500 font-bold uppercase tracking-wider text-[10px]">ROUTE QUERY CONSOLE v1.0.4</span>
            <div className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${isScanning ? "bg-amber-500 animate-pulse" : "bg-emerald-500"}`} />
              <span className="text-[9px] font-bold text-zinc-500 uppercase">{isScanning ? "running" : "idle"}</span>
            </div>
          </div>

          <div className="max-h-[160px] overflow-y-auto space-y-2.5 pr-1">
            {visibleLogs.map((log, index) => (
              <div key={index} className="flex gap-2 items-start">
                <span className="text-electric shrink-0">&gt;</span>
                <span className="text-zinc-200">
                  <DecryptText text={log} speed={15} triggerOnLoad={true} />
                </span>
              </div>
            ))}
            
            {isScanning && (
              <div className="pt-2 flex items-center gap-3">
                <div className="flex-1 bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-electric h-full rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-[10px] text-zinc-500 font-bold w-8 text-right">{progress}%</span>
              </div>
            )}
            <div ref={consoleEndRef} />
          </div>
        </div>
      )}

      {/* Availability Scan Result Card */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-emerald-500/30 bg-emerald-500/[0.02] p-6 text-left shadow-[0_15px_40px_rgba(16,185,129,0.05),0_0_20px_rgba(16,185,129,0.03)] relative overflow-hidden"
          >
            {/* Ambient green spotlight glow */}
            <div className="absolute top-0 right-0 h-40 w-40 -mr-16 -mt-16 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-5">
              <div className="h-7 w-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-sm font-extrabold text-white tracking-wide">Verification Success &mdash; Slots Confirmed</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-5 border-b border-white/5 mb-5 text-xs text-zinc-300">
              <div className="space-y-1.5">
                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">RTO Verified Car</p>
                <p className="font-extrabold text-white flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  BMW X5 (Chassis ID Verified)
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Service Neighborhood</p>
                <p className="font-extrabold text-white flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                  Rohini, Sector 3 (Delhi)
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Daily Wash Slot</p>
                <p className="font-extrabold text-white flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                  06:30 AM (Every Morning)
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">Washing Technician</p>
                <p className="font-extrabold text-white flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-neon-cyan" />
                  Suresh Babu (Verified Partner)
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-zinc-400 text-xs">Standard Subscription Offer</p>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-2xl font-black text-white">₹2,499</span>
                  <span className="text-zinc-500 text-[11px]">/month</span>
                </div>
              </div>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto text-center rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-98 transition-all px-6 py-2.5 text-xs font-bold text-zinc-950 shadow-md shadow-emerald-500/10"
              >
                Secure Slot Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
