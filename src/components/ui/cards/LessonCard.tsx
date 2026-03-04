import React from "react";
import Link from "next/link";

interface LessonCardProps {
  title: string;
  jpTitle: string;
  description: string;
  slug: string;
  progress: number;
  icon: React.ReactNode;
  locked?: boolean;
}

export default function LessonCard({
  title,
  jpTitle,
  description,
  slug,
  progress,
  icon,
  locked = false,
}: LessonCardProps) {
  return (
    <Link
      href={locked ? "#" : `/lessons/${slug}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-800/80 bg-black/40 p-5 transition-all
        ${locked ? "opacity-60 cursor-not-allowed" : "hover:border-red-500/50 hover:bg-black/70 hover:-translate-y-1"}
      `}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 font-bold text-6xl transform translate-x-4 -translate-y-4 pointer-events-none group-hover:opacity-20 transition-opacity group-hover:text-red-500">
        {jpTitle}
      </div>
      
      <div>
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 group-hover:text-red-400 group-hover:bg-red-500/10 group-hover:border-red-500/30 transition-all">
          {icon}
        </div>
        
        <h3 className="text-lg font-bold text-slate-100 mb-1">{title}</h3>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-6">
          {description}
        </p>
      </div>

      <div className="mt-auto">
        <div className="flex justify-between items-end mb-1.5">
          <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-slate-500">
            {locked ? "Locked" : "Mastery"}
          </span>
          <span className={`text-[0.7rem] font-bold ${locked ? "text-slate-600" : "text-slate-300"}`}>
            {progress}%
          </span>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ${
              locked ? "bg-slate-700" : 
              progress === 100 ? "bg-lime-500 shadow-[0_0_10px_rgba(132,204,22,0.8)]" : 
              "bg-red-500 shadow-[0_0_10px_rgba(220,38,38,0.8)]"
            }`}
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>
    </Link>
  );
}
