"use client";

import React from "react";
import { Bell, Flame, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AppTopBar() {
  const pathname = usePathname();
  
  // Format pathname for display (e.g., /lessons/hiragana -> "Lessons / Hiragana")
  const pathParts = pathname.split("/").filter(Boolean);
  const title = pathParts.length > 0 
    ? pathParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" / ")
    : "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-black/60 px-4 sm:px-6 lg:px-8 backdrop-blur-xl">
      <div className="flex items-center">
        {/* Mobile menu button could go here */}
        <h1 className="text-sm font-semibold tracking-wide text-slate-200">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        {/* Streak Indicator */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.15)]">
          <Flame className="h-3.5 w-3.5 fill-orange-500" />
          <span>6 Days</span>
        </div>

        {/* XP Indicator */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400 shadow-[0_0_12px_rgba(220,38,38,0.15)]">
          <Zap className="h-3.5 w-3.5 fill-red-500" />
          <span>4,200 XP</span>
        </div>

        {/* Notifications */}
        <button className="relative text-slate-400 hover:text-slate-200 transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
          </span>
        </button>

        {/* Profile Avatar Trigger */}
        <Link href="/profile" className="flex items-center gap-2 pl-2 border-l border-slate-700/50">
          <div className="h-7 w-7 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center overflow-hidden flex-shrink-0 relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-transparent" />
             <span className="text-[0.6rem] font-bold text-slate-300">NK</span>
          </div>
          <div className="hidden flex-col md:flex">
             <span className="text-[0.7rem] font-medium text-slate-200 leading-none">Naitik</span>
             <span className="text-[0.6rem] text-slate-500 leading-none mt-0.5">Level 5</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
