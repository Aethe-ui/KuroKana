import Link from "next/link";

const features = [
  {
    title: "Adaptive learning path",
    jp: "学習ルート",
    description:
      "Move from Hiragana to advanced Kanji with a guided, adaptive curriculum that unlocks content as you level up.",
    pill: "Smart progression",
  },
  {
    title: "XP, streaks & levels",
    jp: "継続",
    description:
      "Stay motivated with daily streaks, XP, and seasonal ranks designed for long-term retention—not just quick wins.",
    pill: "Gamified mastery",
  },
  {
    title: "Real kanji focus",
    jp: "漢字",
    description:
      "Track every character you conquer with kanji heatmaps, stroke order cards, and JLPT-aware groupings.",
    pill: "Kanji-first design",
  },
];

const testimonials = [
  {
    name: "Aya, Product Designer",
    subtitle: "From anime fan to N3 in 11 months",
    quote:
      "KuroKana turned my late-night anime obsession into structured Japanese practice. The streak system is unforgiving—in the best way.",
  },
  {
    name: "Marco, Software Engineer",
    subtitle: "Daily 20-minute streak since Season 02",
    quote:
      "Feels like a premium developer dashboard but for language learning. The progress graphs are addictive and brutally honest.",
  },
  {
    name: "Rin, Student",
    subtitle: "Balanced school & kanji grind",
    quote:
      "The bite-sized challenges and XP bursts make kanji reviews feel like clearing quests. It finally clicked for me.",
  },
];

export default function Home() {
  return (
    <div className="kk-soft-fade grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
      {/* Hero */}
      <section className="kk-glass kk-card-border relative overflow-hidden p-6 sm:p-8 md:p-10">
        <div className="pointer-events-none absolute -left-32 top-32 h-64 w-64 rounded-full bg-red-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 -top-24 h-72 w-72 rounded-full bg-red-500/25 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:gap-7">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-red-500/40 bg-black/60 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-200 shadow-[0_0_32px_rgba(220,38,38,0.7)]">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_18px_rgba(248,113,113,0.9)]" />
            <span className="text-slate-300/80">Season 01 · Night Shift</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <p className="kk-hero-title text-xs font-semibold uppercase tracking-[0.3em] text-red-400/90">
              日本語学習インターフェース
            </p>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Master Japanese the{" "}
              <span className="relative text-red-400">
                Smart Way
                <span className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-red-400 via-red-200 to-transparent" />
              </span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300/80 sm:text-base">
              KuroKana blends{" "}
              <span className="text-slate-100">
                cyberpunk dashboards, JLPT-aware lessons, and game-like
                progression
              </span>{" "}
              into a focused Japanese learning system that fits into your
              nightly routine.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/signup"
              className="kk-focus-ring group inline-flex items-center gap-2 rounded-full bg-red-600/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-slate-50 shadow-[0_16px_60px_rgba(248,113,113,0.85)] transition-all hover:-translate-y-0.5 hover:bg-red-500 hover:shadow-[0_18px_80px_rgba(248,113,113,1)] active:translate-y-0"
            >
              <span>Start Learning</span>
              <span className="h-px w-5 bg-gradient-to-r from-slate-100 via-red-200 to-red-500" />
              <span className="text-[0.65rem] uppercase text-slate-200/80">
                Free beta
              </span>
            </Link>
            <Link
              href="/login"
              className="kk-focus-ring inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-black/40 px-4 py-2 text-[0.7rem] font-medium text-slate-200 transition-all hover:border-slate-400 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 shadow-[0_0_14px_rgba(190,242,100,0.9)]" />
              <span>Already in the grid? Log in</span>
            </Link>
          </div>

          <dl className="mt-1 grid grid-cols-3 gap-3 text-[0.7rem] text-slate-300/80 sm:mt-2 sm:gap-4 sm:text-xs">
            <div className="rounded-lg border border-white/5 bg-black/40 px-3 py-2">
              <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-slate-400">
                Daily streaks
              </dt>
              <dd className="mt-1 flex items-baseline gap-1">
                <span className="text-lg font-semibold text-red-400">27</span>
                <span className="text-[0.65rem] text-slate-400">day run</span>
              </dd>
            </div>
            <div className="rounded-lg border border-white/5 bg-black/40 px-3 py-2">
              <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-slate-400">
                Kanji logged
              </dt>
              <dd className="mt-1 flex items-baseline gap-1">
                <span className="text-lg font-semibold text-red-400">412</span>
                <span className="text-[0.65rem] text-slate-400">characters</span>
              </dd>
            </div>
            <div className="rounded-lg border border-white/5 bg-black/40 px-3 py-2">
              <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-slate-400">
                Avg. session
              </dt>
              <dd className="mt-1 flex items-baseline gap-1">
                <span className="text-lg font-semibold text-red-400">18</span>
                <span className="text-[0.65rem] text-slate-400">min/night</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Feature stack */}
      <section
        id="features"
        className="kk-glass-soft kk-card-border flex flex-col gap-4 p-5 sm:p-6 md:p-7"
      >
        <header className="flex flex-col gap-2">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
            System overview
          </p>
          <h2 className="text-sm font-medium text-slate-100 sm:text-base">
            A focused stack for serious Japanese learners. No ads, no clutter—
            just clean signal.
          </h2>
        </header>

        <div className="mt-1 space-y-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group relative overflow-hidden rounded-xl border border-slate-800/80 bg-black/40 p-3.5 transition-all hover:border-red-500/60 hover:bg-black/70"
            >
              <div className="pointer-events-none absolute inset-px opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100">
                <div className="h-full w-full bg-gradient-to-r from-red-500/40 via-red-400/10 to-transparent" />
              </div>
              <div className="relative flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2">
                    <p className="text-[0.65rem] font-medium tracking-[0.18em] text-slate-400">
                      {feature.jp}
                    </p>
                    <span className="inline-flex items-center rounded-full bg-red-500/10 px-2 py-0.5 text-[0.6rem] font-medium text-red-300">
                      {feature.pill}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-50">
                    {feature.title}
                  </h3>
                  <p className="text-[0.7rem] leading-relaxed text-slate-300/85">
                    {feature.description}
                  </p>
                </div>
                <div className="mt-1 rounded-full border border-red-500/50 bg-black/60 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-red-200 shadow-[0_0_18px_rgba(220,38,38,0.7)]">
                  XP
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 text-[0.7rem] text-slate-300/80 sm:mt-4">
          <div className="rounded-lg border border-slate-800/80 bg-black/40 p-3">
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-slate-400">
              Learning modes
            </p>
            <p className="mt-1">
              Hiragana, Katakana, Kanji, Vocabulary, and Grammar modules all
              stitched into one timeline.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800/80 bg-black/40 p-3">
            <p className="text-[0.62rem] uppercase tracking-[0.18em] text-slate-400">
              Daily challenge
            </p>
            <p className="mt-1">
              Micro-quizzes, flashcards, and audio drills that adapt to your
              weak spots.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="kk-glass-soft kk-card-border col-span-full mt-1 flex flex-col gap-4 p-5 sm:mt-2 sm:p-6 md:mt-4 md:p-7"
      >
        <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Voices from the grid
            </p>
            <h2 className="text-sm font-medium text-slate-100 sm:text-base">
              Learners who swapped mindless scrolling for nightly kanji runs.
            </h2>
          </div>
          <p className="mt-1 text-[0.7rem] text-slate-400 sm:mt-0">
            Built for students, engineers, and creatives balancing real life
            with real Japanese progress.
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-black/40 p-3.5 text-xs text-slate-300/85 transition-all hover:border-red-500/60 hover:bg-black/70"
            >
              <blockquote className="relative mb-3 leading-relaxed">
                <span className="absolute -top-2 left-0 text-lg text-red-500/70">
                  「
                </span>
                <span className="ml-3 block">{t.quote}</span>
                <span className="absolute -bottom-2 right-1 text-lg text-red-500/70">
                  」{" "}
                </span>
              </blockquote>
              <figcaption className="mt-4 border-t border-slate-800/70 pt-2">
                <p className="font-semibold text-slate-100">{t.name}</p>
                <p className="text-[0.7rem] text-slate-400">{t.subtitle}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-[0.7rem] text-slate-400">
          <p>
            Join the early access cohort and lock in your streak for Season 01.
          </p>
          <Link
            href="/signup"
            className="kk-focus-ring inline-flex items-center gap-2 rounded-full border border-red-500/60 bg-black/60 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-red-200 transition-all hover:bg-red-500/20"
          >
            <span>Enter KuroKana</span>
            <span className="h-px w-4 bg-gradient-to-r from-red-200 to-red-500" />
          </Link>
        </div>
      </section>
    </div>
  );
}
