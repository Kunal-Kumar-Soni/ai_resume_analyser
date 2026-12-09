"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  Play,
  Sparkles,
  TrendingUp,
  Volume2,
  Wand2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

type RolePreset = {
  id: string;
  label: string;
  fileName: string;
  score: number;
  engine: string;
  matched: string[];
  missing: string[];
  suggestion: string;
  impactDelta: string;
};

const ROLE_PRESETS: RolePreset[] = [
  {
    id: "swe",
    label: "Software Eng",
    fileName: "Alex_Rivera_SWE.pdf",
    score: 91,
    engine: "Gemini Pro Audit",
    matched: ["TypeScript", "Next.js", "PostgreSQL", "System Design"],
    missing: ["CI/CD Pipelines"],
    suggestion:
      "Quantify API latency gains in Role #2 (e.g., 'Reduced p95 latency by 42% across 120k daily requests').",
    impactDelta: "+18% recruiter callback lift",
  },
  {
    id: "pm",
    label: "Product Mgr",
    fileName: "Maya_Patel_PM.pdf",
    score: 87,
    engine: "Groq Fast Scan",
    matched: ["Product Roadmap", "A/B Testing", "SQL", "OKRs"],
    missing: ["Go-to-Market"],
    suggestion:
      "Move retention metrics to the top bullet of your current role and highlight cross-functional team size.",
    impactDelta: "+14% ATS keyword density",
  },
  {
    id: "data",
    label: "Data Analyst",
    fileName: "Rohan_Verma_Data.pdf",
    score: 94,
    engine: "Gemini Pro Audit",
    matched: ["Python", "dbt", "Snowflake", "Looker"],
    missing: ["Airflow"],
    suggestion:
      "Strong technical alignment. Add a concise executive summary linking analytics dashboards to revenue impact.",
    impactDelta: "Top 5% ATS match tier",
  },
];

const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const Hero = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [isAudioPreviewing, setIsAudioPreviewing] = useState(false);

  const activePreset = ROLE_PRESETS[activePresetIndex];
  const strokeDashoffset =
    CIRCUMFERENCE - (activePreset.score / 100) * CIRCUMFERENCE;

  const handleGetStarted = () => {
    if (!user) {
      const toastId = toast.warning("Please sign in to analyze your resume", {
        action: {
          label: "Sign In",
          onClick: () => {
            toast.dismiss(toastId);
            router.push("/signin");
          },
        },
      });
    } else {
      router.push("/fileshare");
    }
  };

  const scrollToWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-20 md:pt-14 md:pb-28">
      {/* Architectural Grid & Ambient Spotlight Backdrop */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-linear-to-tr from-indigo-500/20 via-blue-500/15 to-cyan-400/20 blur-3xl dark:from-indigo-500/20 dark:via-blue-500/15 dark:to-emerald-500/15" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex flex-col items-center space-y-7 text-center lg:col-span-6 lg:items-start lg:text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3.5 py-1.5 backdrop-blur-md dark:border-indigo-400/25 dark:bg-indigo-500/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">
                Dual-Engine AI · Gemini + Groq
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-zinc-950 sm:text-5xl md:text-6xl dark:text-white">
                Turn Every Resume Into{" "}
                <span className="bg-linear-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-blue-400 dark:to-emerald-400">
                  Shortlist Calls.
                </span>
              </h1>
              <p className="text-muted-foreground max-w-xl text-base leading-relaxed sm:text-lg">
                Upload your PDF, benchmark against any job description, and get
                an instant ATS score with line-by-line fixes and spoken AI
                feedback.
              </p>
            </div>

            {/* CTA Group */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="group relative h-13 cursor-pointer overflow-hidden rounded-2xl bg-linear-to-r from-indigo-600 via-blue-600 to-indigo-600 bg-[length:200%_100%] px-7 text-sm font-bold text-white shadow-xl shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-indigo-500/40 active:scale-95"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  {user ? "Open Resume Workspace" : "Analyze Resume Free"}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={scrollToWorks}
                className="h-13 cursor-pointer rounded-2xl border-zinc-200/80 bg-white/70 px-6 text-sm font-semibold text-zinc-800 backdrop-blur-md transition-all hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                <Play className="mr-2 h-3.5 w-3.5 fill-current" />
                See How It Works
              </Button>
            </div>

            {/* Key Value Highlights */}
            <div className="grid w-full max-w-lg grid-cols-3 gap-3 border-t border-zinc-200/70 pt-6 dark:border-white/10">
              {[
                { label: "ATS Simulation", value: "0–100 Score" },
                { label: "AI Inference", value: "Groq & Gemini" },
                { label: "Accessibility", value: "Voice Readout" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="text-sm font-extrabold text-zinc-900 sm:text-base dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-xs font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Live ATS Audit Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl lg:col-span-6"
          >
            {/* Outer Ambient Glow */}
            <div className="pointer-events-none absolute -inset-3 rounded-[2.5rem] bg-linear-to-tr from-indigo-500/25 via-cyan-500/20 to-emerald-500/25 opacity-60 blur-2xl dark:opacity-50" />

            {/* Floating Top Badge */}
            <div className="animate-float pointer-events-none absolute -top-4 right-4 z-20 hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-white/95 px-3.5 py-1.5 shadow-lg backdrop-blur-md sm:flex dark:bg-zinc-900/95">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span className="font-mono text-[11px] font-bold text-zinc-800 dark:text-zinc-100">
                {activePreset.impactDelta}
              </span>
            </div>

            {/* Main Interactive Card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white/90 p-5 shadow-2xl shadow-zinc-950/10 backdrop-blur-xl sm:p-6 dark:border-white/10 dark:bg-zinc-950/90 dark:shadow-black/50">
              {/* Role Switcher Header */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/70 pb-4 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      {activePreset.fileName}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                      <Cpu className="h-3 w-3 text-indigo-500" />
                      {activePreset.engine}
                    </p>
                  </div>
                </div>

                {/* Role Preset Pills */}
                <div className="flex items-center gap-1 rounded-xl border border-zinc-200/80 bg-zinc-100/80 p-1 dark:border-white/10 dark:bg-zinc-900">
                  {ROLE_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActivePresetIndex(idx)}
                      className={cn(
                        "cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all",
                        idx === activePresetIndex
                          ? "bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white"
                          : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200",
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreset.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  {/* Score Ring + Keywords Split */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    {/* Circular ATS Score */}
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 sm:col-span-5 dark:border-white/10 dark:bg-zinc-900/60">
                      <div className="relative flex h-24 w-24 items-center justify-center">
                        <svg
                          className="h-24 w-24 -rotate-90"
                          viewBox="0 0 88 88"
                        >
                          <circle
                            cx="44"
                            cy="44"
                            r={RADIUS}
                            strokeWidth="7"
                            fill="none"
                            className="stroke-zinc-200 dark:stroke-zinc-800"
                          />
                          <motion.circle
                            cx="44"
                            cy="44"
                            r={RADIUS}
                            strokeWidth="7"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray={CIRCUMFERENCE}
                            initial={{ strokeDashoffset: CIRCUMFERENCE }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="stroke-emerald-500"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-mono text-2xl font-black text-zinc-900 dark:text-white">
                            {activePreset.score}%
                          </span>
                          <span className="text-[9px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                            ATS Match
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                        Strong Compatibility
                      </div>
                    </div>

                    {/* Keyword Coverage Box */}
                    <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 sm:col-span-7 dark:border-white/10 dark:bg-zinc-900/60">
                      <div>
                        <p className="mb-2 text-[10px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                          Matched Job Keywords
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activePreset.matched.map((kw) => (
                            <span
                              key={kw}
                              className="inline-flex items-center gap-1 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                            >
                              + {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 border-t border-zinc-200/70 pt-2.5 dark:border-white/10">
                        <p className="mb-1.5 text-[10px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                          Gap Detected
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activePreset.missing.map((kw) => (
                            <span
                              key={kw}
                              className="inline-flex items-center gap-1 rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300"
                            >
                              ! Add {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Actionable Suggestion */}
                  <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 dark:border-indigo-400/20 dark:bg-indigo-500/10">
                    <div className="mb-1.5 flex items-center gap-2">
                      <Wand2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span className="font-mono text-[10px] font-bold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">
                        AI Improvement Insight
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed font-medium text-zinc-700 sm:text-sm dark:text-zinc-200">
                      {activePreset.suggestion}
                    </p>
                  </div>

                  {/* Voice Audio Feedback Preview Bar */}
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-4 py-3 dark:border-white/10 dark:bg-zinc-900/70">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsAudioPreviewing((prev) => !prev)}
                        aria-label="Toggle voice feedback preview"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-zinc-900 text-white transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-zinc-950"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <div>
                        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                          {isAudioPreviewing
                            ? "Playing AI Voice Summary..."
                            : "Listen to AI Feedback"}
                        </p>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          Spoken career insights built-in
                        </p>
                      </div>
                    </div>

                    {/* Equalizer Bars */}
                    <div className="flex h-6 items-center gap-1">
                      {[0.4, 0.85, 0.6, 1, 0.5, 0.8, 0.45].map((h, i) => (
                        <span
                          key={i}
                          style={{
                            height: `${Math.round(h * 20)}px`,
                            animationDelay: `${i * 0.12}s`,
                          }}
                          className={cn(
                            "w-1 origin-center rounded-full transition-colors",
                            isAudioPreviewing
                              ? "animate-eq bg-indigo-500 dark:bg-indigo-400"
                              : "bg-zinc-300 dark:bg-zinc-700",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
