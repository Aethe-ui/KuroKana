"use client";

import React from "react";
import { Save, Bell, Shield, Eye, Trash2 } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <header className="mb-6 border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <Settings className="text-blue-400" /> Interface Protocols
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Configure your user experience and account parameters.
        </p>
      </header>

      <div className="space-y-6">
        {/* Account Details */}
        <div className="kk-glass p-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300 mb-4 flex items-center gap-2">
            <UserIcon /> Account Identity
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Username</label>
              <input type="text" defaultValue="Naitik" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 outline-none focus:border-red-500/50 focus:shadow-[0_0_10px_rgba(220,38,38,0.2)]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Email Address</label>
              <input type="email" defaultValue="naitik@cybernet.io" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-slate-400 outline-none cursor-not-allowed" readOnly />
            </div>
          </div>
          <button className="mt-6 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-4 py-2 text-xs font-semibold tracking-widest uppercase rounded-lg transition-colors">
            <Save className="h-4 w-4" /> Save Changes
          </button>
        </div>

        {/* Preferences */}
        <div className="kk-glass-soft p-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300 mb-4 flex items-center gap-2">
            <Bell className="h-4 w-4 text-yellow-500" /> Notifications & Display
          </h2>
          <div className="space-y-4 text-sm text-slate-300">
            <label className="flex items-center justify-between cursor-pointer">
              <span>Daily Practice Reminders</span>
              <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle1" defaultChecked className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" style={{ right: 0, borderColor: '#e50914' }} />
                <label htmlFor="toggle1" className="toggle-label block overflow-hidden h-5 rounded-full bg-red-600 cursor-pointer"></label>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span>Romaji Display (Beginner Mode)</span>
              <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle2" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-slate-400 border-4 appearance-none cursor-pointer" style={{ left: 0, borderColor: '#1e293b' }} />
                <label htmlFor="toggle2" className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-800 cursor-pointer"></label>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span>Show in Leaderboards</span>
              <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle3" defaultChecked className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" style={{ right: 0, borderColor: '#e50914' }} />
                <label htmlFor="toggle3" className="toggle-label block overflow-hidden h-5 rounded-full bg-red-600 cursor-pointer"></label>
              </div>
            </label>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="border border-red-500/30 bg-red-500/5 rounded-2xl p-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500 mb-2 flex items-center gap-2">
            <Shield className="h-4 w-4" /> Danger Zone
          </h2>
          <p className="text-xs text-slate-400 mb-4 max-w-lg">
            Once you delete your account, there is no going back. All your XP, streaks, and progress will be permanently erased.
          </p>
          <button className="flex items-center gap-2 bg-red-600/20 hover:bg-red-600/40 border border-red-500/50 text-red-400 hover:text-red-200 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-lg transition-all drop-shadow-[0_0_10px_rgba(220,38,38,0.2)]">
            <Trash2 className="h-4 w-4" /> Wipe Account Data
          </button>
        </div>
      </div>
    </div>
  );
}

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  );
}
