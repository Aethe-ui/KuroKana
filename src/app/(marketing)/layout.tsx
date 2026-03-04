import React from "react";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="kk-pill flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />
              <span className="text-[0.64rem] text-slate-200/90">黒仮名</span>
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="kk-hero-title text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/80">
                KuroKana
              </span>
              <span className="text-[0.7rem] text-slate-400">
                Master Japanese the smart way
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-300/80 sm:flex">
            <a href="/" className="hover:text-white transition-colors">
              Landing
            </a>
            <a href="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </a>
            <a href="/lessons" className="hover:text-white transition-colors">
              Lessons
            </a>
            <a href="/progress" className="hover:text-white transition-colors">
              Progress
            </a>
            <a href="/profile" className="hover:text-white transition-colors">
              Profile
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden text-xs font-medium text-slate-300/80 transition-colors hover:text-white sm:inline-flex"
            >
              Log in
            </a>
            <a
              href="/signup"
              className="kk-focus-ring group inline-flex items-center gap-2 rounded-full border border-red-500/80 bg-red-600/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-50 shadow-[0_0_28px_rgba(220,38,38,0.75)] transition-all hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-[0_0_42px_rgba(248,113,113,0.95)] active:translate-y-0"
            >
              <span>Start Learning</span>
              <span className="h-px w-4 bg-gradient-to-r from-slate-100/60 via-red-200 to-red-500/90" />
            </a>
          </div>
        </div>
      </header>

      <main className="relative flex-1">
        <div className="pointer-events-none kk-kanji-floating">
          <span
            className="kk-kanji-char"
            style={{ left: "8%", animationDelay: "0s" }}
          >
            学
          </span>
          <span
            className="kk-kanji-char"
            style={{ left: "28%", animationDelay: "4s" }}
          >
            語
          </span>
          <span
            className="kk-kanji-char"
            style={{ left: "52%", animationDelay: "8s" }}
          >
            夢
          </span>
          <span
            className="kk-kanji-char"
            style={{ left: "76%", animationDelay: "12s" }}
          >
            力
          </span>
        </div>

        <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8 lg:pb-20 lg:pt-10">
          {children}
        </div>
      </main>

      <footer className="border-t border-white/5 bg-black/70 py-6 text-xs text-slate-500 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-slate-500/80">
            © {new Date().getFullYear()} KuroKana. Built for focused Japanese
            mastery.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="#features"
              className="text-[0.7rem] text-slate-400 hover:text-slate-200"
            >
              Features
            </a>
            <a
              href="#testimonials"
              className="text-[0.7rem] text-slate-400 hover:text-slate-200"
            >
              Testimonials
            </a>
            <a
              href="#"
              className="text-[0.7rem] text-slate-400 hover:text-slate-200"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-[0.7rem] text-slate-400 hover:text-slate-200"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
