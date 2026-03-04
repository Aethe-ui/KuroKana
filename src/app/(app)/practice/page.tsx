"use client";

import React from "react";
import { Headphones, Keyboard, GraduationCap, SwatchBook } from "lucide-react";
import Link from "next/link";

const practiceModules = [
  {
    title: "Flashcards",
    description: "Spaced repetition reviews tailored to your weak points.",
    icon: <SwatchBook className="h-6 w-6 text-pink-500" />,
    href: "/practice/flashcards",
    color: "pink",
  },
  {
    title: "Listening Comprehension",
    description: "Native audio clips matching your current JLPT level.",
    icon: <Headphones className="h-6 w-6 text-blue-500" />,
    href: "/practice/listening",
    color: "blue",
  },
  {
    title: "Speed Typing",
    description: "Improve your Romaji-to-Kana typing speed under pressure.",
    icon: <Keyboard className="h-6 w-6 text-lime-500" />,
    href: "/practice/typing",
    color: "lime",
  },
  {
    title: "Daily Quiz",
    description: "A 10-question rapid fire test covering mixed subjects.",
    icon: <GraduationCap className="h-6 w-6 text-purple-500" />,
    href: "/practice/quiz",
    color: "purple",
  },
];

export default function PracticePage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-100">Training Simulator</h1>
        <p className="mt-1 text-sm text-slate-400">
          Enter the grid to reinforce skills through intensive practice drills.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {practiceModules.map((module) => (
          <Link
            key={module.title}
            href={module.href}
            className="group relative flex items-center gap-5 overflow-hidden rounded-xl border border-slate-800/80 bg-black/40 p-5 transition-all hover:bg-black/60 hover:-translate-y-1 hover:border-slate-700/80"
          >
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-800/50 border border-slate-700 shadow-[inset_0_0_16px_rgba(255,255,255,0.02)]`}
            >
              <div className="group-hover:scale-110 transition-transform duration-300">
                {module.icon}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-slate-200 group-hover:text-white mb-1.5 transition-colors">
                {module.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[90%]">
                {module.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
