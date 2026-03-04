import type { ReactNode } from "react";
import clsx from "clsx";

type KkCardProps = {
  children: ReactNode;
  className?: string;
  soft?: boolean;
};

export function KkCard({ children, className, soft }: KkCardProps) {
  return (
    <section
      className={clsx(
        "kk-card-border kk-soft-fade relative overflow-hidden rounded-2xl border border-slate-800/80 bg-black/50 p-5 sm:p-6",
        soft && "kk-glass-soft",
        !soft && "kk-glass",
        className,
      )}
    >
      {children}
    </section>
  );
}

