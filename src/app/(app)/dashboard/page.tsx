"use client";

import React from "react";
import Link from "next/link";
import { Play, Flame, Zap, Trophy, History } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome & Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 kk-glass p-6">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500 mb-1">
                Welcome Back
              </p>
              <h2 className="text-2xl font-bold text-slate-100">
                Ready to conquer <span className="text-red-400">Kanji</span> today?
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-md">
                You're currently on N5 Vocabulary Lesson 4. Keep your streak alive!
              </p>
            </div>
            
            <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-4">
              <div className="flex items-center gap-4 w-full">
                <div className="flex-1">
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs font-medium text-slate-300">Level 5 Progress</span>
                    <span className="text-xs font-medium text-red-400">45%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full w-[45%] shadow-[0_0_12px_rgba(220,38,38,0.8)]" />
                  </div>
                </div>
                <Link
                  href="/lessons/vocabulary"
                  className="kk-focus-ring flex items-center justify-center gap-2 rounded-full bg-red-600/90 hover:bg-red-500 px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all"
                >
                  <Play className="h-3.5 w-3.5" /> Continue
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="flex flex-col gap-4">
          <div className="kk-glass-soft p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shadow-[inset_0_0_20px_rgba(249,115,22,0.1)]">
              <Flame className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-slate-500 mb-0.5">Daily Streak</p>
              <p className="text-xl font-bold text-slate-200">6 Days</p>
            </div>
          </div>
          
          <div className="kk-glass-soft p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-[inset_0_0_20px_rgba(220,38,38,0.1)]">
              <Zap className="h-6 w-6 text-red-500" />
            </div>
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-slate-500 mb-0.5">Total XP</p>
              <p className="text-xl font-bold text-slate-200">4,200 XP</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Pathway */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Today's Missions</h3>
          
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="kk-glass-soft flex items-center justify-between p-4 group hover:border-red-500/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-lg text-slate-400">
                    {i === 1 ? '漢' : i === 2 ? '語' : '読'}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200 group-hover:text-red-400 transition-colors">
                      {i === 1 ? 'Kanji Mix Review' : i === 2 ? 'Core 2K Vocabulary' : 'Reading Practice'}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">20 items • +50 XP</p>
                  </div>
                </div>
                <button className="h-8 w-8 rounded-full border border-slate-700 bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-red-400 hover:border-red-500/50 transition-all">
                  <Play className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          {/* Leaderboard Preview */}
          <div className="kk-glass p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <Trophy className="h-3.5 w-3.5 text-yellow-500" />
                Leaderboard
              </h3>
              <Link href="/leaderboard" className="text-[0.65rem] text-slate-500 hover:text-red-400 uppercase tracking-wider">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {[
                { rank: 1, name: 'Kenji', xp: 5400 },
                { rank: 2, name: 'Sakura', xp: 5000 },
                { rank: 3, name: 'Naitik', xp: 4200, isMe: true },
              ].map((user) => (
                <div key={user.rank} className={`flex items-center justify-between rounded-md px-3 py-2 text-sm ${user.isMe ? 'bg-red-500/10 border border-red-500/20 shadow-[inset_0_0_12px_rgba(220,38,38,0.1)]' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${user.rank === 1 ? 'text-yellow-500' : user.rank === 2 ? 'text-slate-300' : 'text-orange-400'}`}>
                      #{user.rank}
                    </span>
                    <span className={user.isMe ? 'text-red-400 font-medium' : 'text-slate-300'}>{user.name}</span>
                  </div>
                  <span className="text-xs text-slate-500">{user.xp} XP</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="kk-glass-soft p-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 mb-4">
              <History className="h-3.5 w-3.5" />
              Recent Activity
            </h3>
            <div className="relative border-l border-slate-800 ml-2 space-y-4">
              <div className="relative pl-4">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-slate-900 bg-red-500 shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                <p className="text-xs font-medium text-slate-300">Completed "Basic Greetings"</p>
                <p className="text-[0.6rem] text-slate-500 mt-0.5">2 hours ago</p>
              </div>
              <div className="relative pl-4">
                <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-slate-900 bg-slate-700" />
                <p className="text-xs text-slate-400">Earned 100 XP</p>
                <p className="text-[0.6rem] text-slate-500 mt-0.5">Yesterday</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
