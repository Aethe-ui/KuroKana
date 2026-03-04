"use client";

import React from "react";
import { Trophy, Medal, Star, Flame, Zap, Compass, Shield } from "lucide-react";

const achievements = [
  { title: "First Uplink", desc: "Completed the first lesson.", icon: <Zap />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", unlocked: true },
  { title: "7 Day Streak", desc: "Maintained a steady neural link for a week.", icon: <Flame />, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", unlocked: true },
  { title: "Hiragana Master", desc: "100% completion in Hiragana module.", icon: <Shield />, color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", unlocked: true },
  { title: "Katakana Initiate", desc: "Started the Katakana syllabus.", icon: <Compass />, color: "text-lime-400", bg: "bg-lime-500/10", border: "border-lime-500/30", unlocked: true },
  { title: "Kanji Beginner", desc: "Learned your first 10 Kanji characters.", icon: <Star />, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30", unlocked: false },
  { title: "Night Owl", desc: "Completed lessons 3 days in a row after midnight.", icon: <Medal />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30", unlocked: false },
];

export default function AchievementsPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-800">
        <Trophy className="h-6 w-6 text-yellow-500" />
        <div>
          <h1 className="text-xl font-bold text-slate-100">Trophy Room</h1>
          <p className="text-xs text-slate-400 mt-1">Unlock badges by dominating criteria.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((ach, i) => (
          <div 
            key={i} 
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all ${
              ach.unlocked 
                ? `bg-black/40 ${ach.border} hover:bg-black/60 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]` 
                : 'bg-slate-900/30 border-slate-800/50 opacity-50 grayscale'
            }`}
          >
            <div className={`h-16 w-16 rounded-full flex items-center justify-center mb-4 border ${
              ach.unlocked ? `${ach.bg} ${ach.border} ${ach.color}` : 'bg-slate-800 border-slate-700 text-slate-500'
            }`}>
              <div className={ach.unlocked ? 'drop-shadow-[0_0_8px_currentColor]' : ''}>
                {React.cloneElement(ach.icon as React.ReactElement, { className: "h-8 w-8" })}
              </div>
            </div>
            <h3 className={`text-sm font-bold mb-1.5 ${ach.unlocked ? 'text-slate-200' : 'text-slate-400'}`}>
              {ach.title}
            </h3>
            <p className="text-center text-[0.65rem] text-slate-400 leading-relaxed max-w-[80%]">
              {ach.desc}
            </p>
            {ach.unlocked && (
              <span className="mt-4 text-[0.6rem] font-bold uppercase tracking-widest text-slate-500 bg-slate-800/80 px-2 py-0.5 rounded">
                Unlocked
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
