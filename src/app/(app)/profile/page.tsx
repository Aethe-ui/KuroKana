"use client";

import React from "react";
import { User, Settings, CheckCircle2, Shield } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="kk-glass relative overflow-hidden p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative">
          <div className="h-28 w-28 rounded-2xl bg-slate-900 border-2 border-slate-700 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/30 to-transparent" />
            <span className="text-4xl font-bold text-slate-300 drop-shadow-md relative z-10">NK</span>
          </div>
          <div className="absolute -bottom-3 -right-3 h-10 w-10 flex items-center justify-center rounded-full bg-slate-900 border border-slate-700 shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            <span className="text-xs font-bold font-mono text-red-500">Lv5</span>
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left relative z-10">
          <h1 className="text-3xl font-bold text-slate-100 mb-1">Naitik</h1>
          <p className="text-sm font-medium text-slate-400 font-mono tracking-widest mb-4">
            @naitik_kanha
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-4">
             <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[0.65rem] font-semibold uppercase tracking-widest text-slate-300">
               <User className="h-3 w-3" /> Member since 2026
             </span>
             <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-[0.65rem] font-semibold uppercase tracking-widest text-red-400 shadow-[inset_0_0_10px_rgba(220,38,38,0.1)]">
               <Shield className="h-3 w-3" /> Early Adopter
             </span>
          </div>
        </div>
        
        <a href="/settings" className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-colors">
          <Settings className="h-5 w-5" />
        </a>
      </div>

      {/* Profile Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Level", val: "5", desc: "Novice" },
          { label: "Total XP", val: "1,200", desc: "xp earned" },
          { label: "Lessons", val: "18", desc: "completed" },
          { label: "Badges", val: "4", desc: "unlocked" },
        ].map((s, i) => (
          <div key={i} className="kk-glass-soft p-5 flex flex-col justify-center items-center text-center">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-2">{s.label}</p>
            <p className="text-2xl font-bold text-slate-200 mb-1">{s.val}</p>
            <p className="text-[0.6rem] text-slate-400 italic">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Recent Achievements */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 pl-2 border-l-2 border-red-500">
          Recent Milestones
        </h3>
        
        <div className="space-y-3">
          {[
            { icon: <CheckCircle2 className="text-lime-500 h-5 w-5" />, title: "7 Day Streak", date: "Today" },
            { icon: <CheckCircle2 className="text-blue-500 h-5 w-5" />, title: "Hiragana Master", date: "2 Days Ago" },
            { icon: <CheckCircle2 className="text-yellow-500 h-5 w-5" />, title: "First 100 XP", date: "1 Week Ago" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-800/80 bg-black/40">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {item.icon}
                </div>
                <p className="font-semibold text-sm text-slate-300">{item.title}</p>
              </div>
              <span className="text-[0.65rem] uppercase tracking-widest text-slate-500">{item.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
