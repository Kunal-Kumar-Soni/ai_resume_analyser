"use client";

import { LuFileUp, LuSparkles, LuTarget } from "react-icons/lu";

import {
  CheckCircle2,
  FileText,
  SlidersHorizontal,
  Volume2,
} from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    id: "01",
    title: "Upload Your PDF Resume",
    description:
      "Drop your current resume PDF into our encrypted workspace. Text and structure are parsed locally in seconds.",
    icon: LuFileUp,
    accent: "from-indigo-500 to-blue-500",
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-2xl border border-dashed border-indigo-500/30 bg-indigo-500/5 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
            resume_2026.pdf
          </span>
        </div>
        <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          Parsed
        </span>
      </div>
    ),
  },
  {
    id: "02",
    title: "Match Job & Pick AI Model",
    description:
      "Paste the target job description and choose Groq for rapid checks or Gemini for a deep, nuanced audit.",
    icon: LuTarget,
    accent: "from-blue-500 to-cyan-500",
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/90 px-3.5 py-2.5 dark:border-white/10 dark:bg-zinc-950/60">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">
            Engine Selected
          </span>
        </div>
        <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
          Gemini + JD
        </span>
      </div>
    ),
  },
  {
    id: "03",
    title: "Score, Fix & Listen",
    description:
      "Receive your 0–100 ATS score, prioritized improvement points, and listen to spoken audio feedback anytime.",
    icon: LuSparkles,
    accent: "from-cyan-500 to-emerald-500",
    preview: (
      <div className="mt-5 flex items-center justify-between rounded-2xl border border-emerald-500/25 bg-emerald-500/5 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            ATS Score: 92%
          </span>
        </div>
        <Volume2 className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
      </div>
    ),
  },
];

const Works = () => {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 border-y border-zinc-200/60 bg-zinc-50/60 py-16 md:py-24 dark:border-white/10 dark:bg-zinc-950/40"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs font-bold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Simple Workflow
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl dark:text-white">
            From Upload to Interview-Ready{" "}
            <span className="bg-linear-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
              in 3 Steps.
            </span>
          </h2>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            No cluttered spreadsheets or guesswork. Upload once and get an
            actionable roadmap tailored to the role.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Desktop Connecting Line */}
          <div className="pointer-events-none absolute top-14 right-16 left-16 hidden h-px bg-linear-to-r from-indigo-500/30 via-cyan-500/40 to-emerald-500/30 lg:block" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-zinc-900/70"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div
                      className={`relative z-10 flex h-13 w-13 items-center justify-center rounded-2xl bg-linear-to-br ${step.accent} text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-4xl font-black tracking-tighter text-zinc-200 transition-colors group-hover:text-indigo-500/25 dark:text-zinc-800 dark:group-hover:text-indigo-400/25">
                      {step.id}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {step.preview}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Works;
