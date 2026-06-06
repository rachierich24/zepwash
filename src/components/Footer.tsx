import React from "react";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-midnight pt-20 pb-10">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 left-1/2 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-electric/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand Column */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-neon-cyan p-0.5 shadow-[0_0_10px_rgba(37,99,235,0.2)]">
                <div className="flex h-full w-full items-center justify-center rounded-[6px] bg-midnight">
                  <Sparkles className="h-4 w-4 text-neon-cyan" />
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Zep<span className="text-electric">Wash</span>
              </span>
            </a>
            <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
              Redefining automotive care. Daily doorstep professional car washing managed entirely from your phone.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-zinc-500 hover:text-white transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors" aria-label="Instagram">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Platform</h3>
                <ul role="list" className="mt-4 space-y-3">
                  <li>
                    <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">How It Works</a>
                  </li>
                  <li>
                    <a href="#testimonials" className="text-sm text-zinc-400 hover:text-white transition-colors">Testimonials</a>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Support</h3>
                <ul role="list" className="mt-4 space-y-3">
                  <li>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Help Center</a>
                  </li>
                  <li>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Contact Us</a>
                  </li>
                  <li>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Complaint Center</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1">
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Stay Updated</h3>
                <p className="mt-4 text-sm text-zinc-400">
                  Subscribe to receive automotive care updates and promotional offers.
                </p>
                <form className="mt-4 sm:flex sm:max-w-md">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    className="w-full min-w-0 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-electric focus:border-electric"
                  />
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center rounded-xl bg-electric px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-electric/90 active:scale-95 transition-all"
                    >
                      Subscribe
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="mt-16 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} ZepWash Inc. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
