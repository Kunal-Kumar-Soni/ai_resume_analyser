"use client";

import {
  AudioLines,
  BrainCircuit,
  FolderClock,
  Gauge,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const FeaturesBento = () => {
  return (
    <section id="features" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-100/70 px-3 py-1 dark:border-white/10 dark:bg-white/5">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-700 uppercase dark:text-zinc-300">
              Platform Capabilities
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl dark:text-white">
            Built Like a Recruiter.{" "}
            <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
              Powered by Dual AI.
            </span>
          </h2>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            Every feature in Resume.AI works together to uncover blind spots,
            quantify ATS readiness, and sharpen your story.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Dual AI Engine (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/80 p-7 shadow-sm transition-all duration-300 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5 lg:col-span-7 dark:border-white/10 dark:bg-zinc-900/60"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-sm space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Switchable Groq &amp; Gemini Engines
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Choose ultra-fast Groq inference for instant checks or Gemini
                  for deep semantic evaluation against complex job descriptions.
                </p>
              </div>

              {/* Mini Engine Switcher Mockup */}
              <div className="w-full space-y-2.5 md:w-60">
                <div className="flex items-center justify-between rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-3.5 dark:bg-indigo-500/10">
                  <div className="flex items-center gap-2.5">
                    <Zap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <div>
                      <p className="text-xs font-bold text-zinc-900 dark:text-white">
                        Groq Llama
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                        Low-latency scan
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-indigo-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    Fast
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-3.5 dark:border-white/10 dark:bg-zinc-950/60">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    <div>
                      <p className="text-xs font-bold text-zinc-900 dark:text-white">
                        Google Gemini
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                        Deep role audit
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                    Deep
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: ATS Breakdown (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/80 p-7 shadow-sm transition-all duration-300 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5 lg:col-span-5 dark:border-white/10 dark:bg-zinc-900/60"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                  <Gauge className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  ATS Scoring
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Real Recruiter Scoring
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  See exactly how Applicant Tracking Systems parse your skills,
                  structure, and role keywords.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  {
                    label: "Keyword Match",
                    pct: "92%",
                    bar: "w-[92%] bg-emerald-500",
                  },
                  {
                    label: "Impact Metrics",
                    pct: "84%",
                    bar: "w-[84%] bg-indigo-500",
                  },
                  {
                    label: "ATS Formatting",
                    pct: "96%",
                    bar: "w-[96%] bg-cyan-500",
                  },
                ].map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <span className="text-zinc-600 dark:text-zinc-300">
                        {metric.label}
                      </span>
                      <span className="font-mono text-zinc-900 dark:text-white">
                        {metric.pct}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <div className={`h-full rounded-full ${metric.bar}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 3: Voice Audio Feedback (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/80 p-7 shadow-sm transition-all duration-300 hover:border-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/5 lg:col-span-5 dark:border-white/10 dark:bg-zinc-900/60"
          >
            <div className="space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-400">
                <AudioLines className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Spoken AI Feedback
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  Convert written improvement points into clear spoken audio so
                  you can review your analysis hands-free.
                </p>
              </div>

              <div className="flex items-center gap-1.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-4 py-3 dark:border-white/10 dark:bg-zinc-950/60">
                {[30, 65, 45, 90, 55, 100, 70, 40, 80, 50, 85, 35, 60, 45].map(
                  (height, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${Math.round(height * 0.26)}px` }}
                      className="flex-1 rounded-full bg-linear-to-t from-indigo-500 to-cyan-400 opacity-80 transition-all duration-300 group-hover:opacity-100"
                    />
                  ),
                )}
              </div>
            </div>
          </motion.div>

          {/* Card 4: Resume History Vault (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/80 p-7 shadow-sm transition-all duration-300 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 lg:col-span-7 dark:border-white/10 dark:bg-zinc-900/60"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-sm space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:bg-blue-400/15 dark:text-blue-400">
                  <FolderClock className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Saved History &amp; Version Tracking
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Revisit past resume reports anytime, compare tailored
                  iterations per job role, and track how your ATS score climbs.
                </p>
              </div>

              <div className="w-full space-y-2 md:w-64">
                {[
                  {
                    name: "Frontend_Resume_v3.pdf",
                    score: "92%",
                    tag: "Latest",
                  },
                  {
                    name: "Fullstack_Lead_2026.pdf",
                    score: "86%",
                    tag: "Saved",
                  },
                  {
                    name: "SWE_Intern_Draft.pdf",
                    score: "74%",
                    tag: "Archived",
                  },
                ].map((item, i) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-3.5 py-2.5 text-xs transition-transform duration-300 group-hover:translate-x-1 dark:border-white/10 dark:bg-zinc-950/60"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <span className="truncate font-semibold text-zinc-800 dark:text-zinc-200">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {item.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesBento;
