"use client";

import React from "react";
import { LineChart, Calendar as CalendarIcon, Hash, CheckCircle2 } from "lucide-react";

export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 mb-8">
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <LineChart className="text-red-400" /> Neural Analytics
        </h1>
        <p className="text-sm text-slate-400">
          Track your data flow. Consistency is the key to mastery.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Lessons Completed", value: "23", icon: <CheckCircle2 className="h-5 w-5 text-lime-500" /> },
          { label: "Kanji Logged", value: "45", icon: <Hash className="h-5 w-5 text-purple-500" /> },
          { label: "Current Level", value: "05", icon: <LineChart className="h-5 w-5 text-blue-500" /> },
          { label: "Total XP", value: "4,200", icon: <span className="text-yellow-500 font-bold truncate">XP</span> },
        ].map((stat, i) => (
          <div key={i} className="kk-glass-soft p-4 flex flex-col gap-2 rounded-xl">
            <div className="flex items-center justify-between opacity-80">
              {stat.icon}
            </div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-slate-500 mt-2">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-slate-200">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Mock Chart Area */}
        <div className="kk-glass p-5 col-span-1 lg:col-span-2 min-h-[300px] flex flex-col">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">
            Weekly Study Output
          </h2>
          <div className="flex-1 border border-dashed border-slate-700/50 rounded-lg flex items-center justify-center flex-col bg-slate-900/20">
             <LineChart className="h-8 w-8 text-slate-600 mb-2 opacity-50" />
             <p className="text-xs text-slate-500 font-medium">Chart visualization data stream offline.</p>
             <p className="text-[0.6rem] text-slate-600 mt-1">Pending Recharts or Chart.js integration.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
