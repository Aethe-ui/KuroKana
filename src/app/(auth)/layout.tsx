import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-black overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 kk-grid-overlay opacity-40 mix-blend-add" />
      <div className="absolute inset-0 kk-noise opacity-20" />
      
      {/* Glowing orbs */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-red-600/20 blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-red-600/10 blur-[100px]" />

      <header className="absolute top-0 w-full p-4 sm:p-6 z-50">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Abort and Return
        </Link>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center">
        {children}
      </main>
    </div>
  );
}
