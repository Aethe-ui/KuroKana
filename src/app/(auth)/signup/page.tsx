"use client";

import React from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 justify-center rounded-full border border-lime-500/40 bg-black/60 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-200 shadow-[0_0_32px_rgba(132,204,22,0.7)] mb-6">
            <span className="h-2 w-2 rounded-full bg-lime-500 shadow-[0_0_18px_rgba(163,230,53,0.9)]" />
            <span className="text-slate-300">New Operative</span>
          </div>
          <h1 className="text-2xl font-bold tracking-widest text-slate-100 uppercase">
            Recruitment
          </h1>
          <p className="text-sm text-slate-400 mt-2">Join KuroKana and start your mastery.</p>
        </div>

        <div className="kk-glass p-8 bg-black/80">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[0.65rem] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Username</label>
              <input 
                type="text" 
                placeholder="Choose alias"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-4 py-2 text-sm text-slate-200 outline-none focus:border-red-500/50 focus:shadow-[0_0_15px_rgba(220,38,38,0.15)] transition-all" 
              />
            </div>
            <div>
              <label className="block text-[0.65rem] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Email Address</label>
              <input 
                type="email" 
                placeholder="Secure terminal addy"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-4 py-2 text-sm text-slate-200 outline-none focus:border-red-500/50 focus:shadow-[0_0_15px_rgba(220,38,38,0.15)] transition-all" 
              />
            </div>
            <div>
               <label className="block text-[0.65rem] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Password</label>
               <input 
                 type="password" 
                 placeholder="••••••••"
                 className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-4 py-2 text-sm text-slate-200 outline-none focus:border-red-500/50 focus:shadow-[0_0_15px_rgba(220,38,38,0.15)] transition-all" 
               />
            </div>
            
            <Link 
              href="/dashboard"
              className="w-full kk-focus-ring flex items-center justify-center gap-2 mt-6 rounded-lg bg-red-600 hover:bg-red-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all"
            >
              <UserPlus className="w-4 h-4" /> Create Link
            </Link>
          </form>

          <p className="text-center text-[0.65rem] text-slate-500 uppercase tracking-widest mt-6">
            Existing operative? <Link href="/login" className="text-slate-300 hover:text-white font-medium">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
