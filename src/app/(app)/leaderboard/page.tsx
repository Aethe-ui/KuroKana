"use client";

import React from "react";
import { Medal, Crown, ShieldAlert } from "lucide-react";

const leaderboardData = [
  { rank: 1, username: "Kenji", xp: 5400, trend: "up", avatar: "KJ" },
  { rank: 2, username: "Sakura", xp: 5000, trend: "same", avatar: "SK" },
  { rank: 3, username: "Naitik", xp: 4200, trend: "up", avatar: "NK", isMe: true },
  { rank: 4, username: "Yuki", xp: 3950, trend: "down", avatar: "YK" },
  { rank: 5, username: "Ronin77", xp: 3100, trend: "up", avatar: "RN" },
  { rank: 6, username: "Aya_Learns", xp: 2800, trend: "same", avatar: "AL" },
];

export default function LeaderboardPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <header className="flex flex-col items-center justify-center text-center py-8 mb-4 border-b border-slate-800">
        <div className="relative mb-3">
          <Medal className="h-12 w-12 text-red-500 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]" />
          <Crown className="absolute -top-3 -right-3 h-6 w-6 text-yellow-500 fill-yellow-500/20 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)] -rotate-12" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100">Global Hierarchy</h1>
        <p className="text-sm font-medium text-slate-400 mt-2 max-w-sm">
          Compete with learners worldwide. Top 3 advance to the Diamond Division next week.
        </p>
      </header>

      <div className="kk-glass overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-black/80 text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold w-16 text-center">Rank</th>
              <th scope="col" className="px-6 py-4 font-semibold">Operative</th>
              <th scope="col" className="px-6 py-4 font-semibold text-right">Total XP</th>
              <th scope="col" className="px-6 py-4 font-semibold w-24 text-center">Division</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium">
            {leaderboardData.map((user) => (
              <tr 
                key={user.rank}
                className={`transition-colors hover:bg-white/5 ${
                  user.isMe ? "bg-red-500/5 text-slate-200 shadow-[inset_4px_0_0_rgba(220,38,38,0.8)]" : ""
                }`}
              >
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center justify-center h-8 w-8 rounded-full font-bold ${
                    user.rank === 1 ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/30 shadow-[0_0_10px_rgba(234,179,8,0.2)]" :
                    user.rank === 2 ? "bg-slate-300/10 text-slate-300 border border-slate-300/30" :
                    user.rank === 3 ? "bg-orange-500/10 text-orange-400 border border-orange-500/30" :
                    "text-slate-500"
                  }`}>
                    {user.rank}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded flex items-center justify-center text-[0.6rem] font-bold ${user.isMe ? 'bg-red-600 border border-red-500' : 'bg-slate-800 border border-slate-700'}`}>
                      {user.avatar}
                    </div>
                    <div>
                      <span className={`text-base block ${user.isMe ? "text-red-400 font-bold" : "text-slate-200"}`}>
                        {user.username}
                      </span>
                      {user.isMe && <span className="text-[0.6rem] uppercase tracking-widest text-slate-500 mt-0.5">You</span>}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`font-mono text-lg ${user.isMe ? "text-slate-100" : "text-slate-300"}`}>
                    {user.xp.toLocaleString()}
                  </span>
                  <span className="text-[0.6rem] text-slate-500 ml-1">XP</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <ShieldAlert className={`h-5 w-5 mx-auto ${user.rank <= 3 ? "text-blue-400" : "text-slate-600"}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
