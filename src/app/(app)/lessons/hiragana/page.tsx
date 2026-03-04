"use client";

import React, { useState } from "react";
import { ArrowLeft, Play, FastForward, CheckCircle, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function HiraganaLessonPage() {
  const [stage, setStage] = useState(0);

  const characterObj = {
    kana: "あ",
    romaji: "a",
    meaning: "a",
    audio: "/audio/a.mp3"
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header className="flex items-center justify-between border-b border-slate-800 pb-4 mb-8">
        <Link href="/lessons" className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-slate-200 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Go Back
        </Link>
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full text-xs font-semibold tracking-widest text-red-400">
           <span className="uppercase text-[0.6rem]">Progress</span>
           <span className="text-slate-200">20%</span>
        </div>
      </header>

      {/* Main Flashcard / Learning Content */}
      <div className="kk-glass flex flex-col items-center justify-center p-12 min-h-[400px]">
        
        {stage === 0 && (
          <div className="text-center w-full flex flex-col items-center animate-in fade-in zoom-in duration-300">
             <div className="text-[14rem] font-bold text-slate-100 leading-none drop-shadow-[0_0_40px_rgba(220,38,38,0.4)] relative">
                {characterObj.kana}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-red-600/10 blur-[50px] rounded-full -z-10" />
             </div>
             
             <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-center max-w-sm w-full">
                <div className="border border-slate-700/50 bg-slate-900/50 rounded-xl p-3">
                   <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-slate-500 mb-1">Romaji</p>
                   <p className="text-2xl font-bold text-slate-200 font-mono">{characterObj.romaji}</p>
                </div>
                <div className="border border-slate-700/50 bg-slate-900/50 rounded-xl p-3">
                   <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-slate-500 mb-1">Meaning</p>
                   <p className="text-2xl font-bold text-slate-200 font-mono">{characterObj.meaning}</p>
                </div>
             </div>
             
             <button className="mt-10 flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-full px-6 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:bg-slate-700 text-slate-200 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(220,38,38,0.3)]">
                <Play className="h-5 w-5 text-red-500" />
                <span className="text-sm font-semibold tracking-widest uppercase">Play Audio</span>
             </button>
          </div>
        )}

      </div>

      {/* Controls */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-6">
        <button className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-white px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl transition-colors">
          <RotateCcw className="h-4 w-4" /> Restart
        </button>
        <button className="kk-focus-ring flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white px-8 py-3 bg-red-600 hover:bg-red-500 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all">
          Next <FastForward className="h-4 w-4" />
        </button>
      </div>

    </div>
  );
}
