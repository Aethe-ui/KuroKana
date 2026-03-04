"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  BrainCircuit,
  LineChart,
  Trophy,
  Medal,
  User,
  Settings,
  LogOut,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Lessons", href: "/lessons", icon: BookOpen },
  { name: "Practice", href: "/practice", icon: BrainCircuit },
  { name: "Progress", href: "/progress", icon: LineChart },
  { name: "Achievements", href: "/achievements", icon: Trophy },
  { name: "Leaderboard", href: "/leaderboard", icon: Medal },
];

const bottomNavItems = [
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r border-slate-800/80 bg-black/50 backdrop-blur-xl sm:flex">
      <div className="flex h-16 items-center px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600/20 shadow-[0_0_12px_rgba(220,38,38,0.5)]">
            <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(248,113,113,0.9)]" />
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-slate-100">
            KuroKana
          </span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between overflow-y-auto kk-scrollbar py-4">
        <nav className="space-y-1.5 px-3">
          <p className="px-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-2">
            Main Menu
          </p>
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-red-500/10 text-red-400 border border-red-500/20 shadow-[inset_0_0_12px_rgba(220,38,38,0.1)]"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <item.icon
                  className={`h-4 w-4 ${isActive ? "text-red-400" : "text-slate-500 group-hover:text-slate-300"}`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <nav className="mt-8 space-y-1.5 px-3">
          <p className="px-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-2">
            Account
          </p>
          {bottomNavItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-slate-800 text-slate-100"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <item.icon className="h-4 w-4 text-slate-500 group-hover:text-slate-300" />
                {item.name}
              </Link>
            );
          })}
          <button className="w-full group flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-all text-slate-400 hover:bg-white/5 hover:text-red-400">
            <LogOut className="h-4 w-4 text-slate-500 group-hover:text-red-400" />
            Sign Out
          </button>
        </nav>
      </div>
    </aside>
  );
}
