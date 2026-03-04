"use client";

import React from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 justify-center rounded-full border border-red-500/40 bg-black/60 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-200 shadow-[0_0_32px_rgba(220,38,38,0.7)] mb-6">
            <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />
            <span className="text-slate-300">System Uplink</span>
          </div>
          <h1 className="text-2xl font-bold tracking-widest text-slate-100 uppercase">
            Authentication
          </h1>
          <p className="text-sm text-slate-400 mt-2">Enter your credentials to resume your streak.</p>
        </div>

        <div className="kk-glass p-8 bg-black/80">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[0.65rem] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Email / Username</label>
              <input 
                type="text" 
                placeholder="naitik"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-red-500/50 focus:shadow-[0_0_15px_rgba(220,38,38,0.15)] transition-all" 
              />
            </div>
            <div>
               <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[0.65rem] font-semibold text-slate-500 uppercase tracking-widest">Password</label>
                  <a href="#" className="text-[0.65rem] text-red-500 hover:text-red-400 hover:underline">Forgot?</a>
               </div>
               <input 
                 type="password" 
                 placeholder="••••••••"
                 className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-red-500/50 focus:shadow-[0_0_15px_rgba(220,38,38,0.15)] transition-all" 
               />
            </div>
            
            <Link 
              href="/dashboard"
              className="w-full kk-focus-ring flex items-center justify-center gap-2 mt-4 rounded-lg bg-red-600 hover:bg-red-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all"
            >
              <LogIn className="w-4 h-4" /> Initialize Connection
            </Link>
          </form>

          <p className="text-center text-xs text-slate-500 mt-6">
            New operative? <Link href="/signup" className="text-red-400 hover:text-red-300 font-medium">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
