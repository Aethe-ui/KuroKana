import type { ReactNode } from "react";

type StatPillProps = {
  label: string;
  value: ReactNode;
  hint?: string;
};

export function StatPill({ label, value, hint }: StatPillProps) {
  return (
    <div className="kk-pill flex min-w-[9rem] flex-col gap-1 px-3 py-2 text-[0.7rem] text-slate-200">
      <p className="text-[0.6rem] uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
      <div className="flex items-baseline gap-1">
        <span className="text-lg font-semibold text-red-400">{value}</span>
        {hint ? (
          <span className="text-[0.6rem] text-slate-400">{hint}</span>
        ) : null}
      </div>
    </div>
  );
}

