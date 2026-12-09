"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

type LogoLoaderProps = {
  text?: string;
  className?: string;
};

const LogoLoader = ({
  text = "Preparing Resume.AI",
  className,
}: LogoLoaderProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center gap-7",
        className,
      )}
    >
      {/* Orbital Emblem */}
      <div className="relative flex h-32 w-32 items-center justify-center">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute inset-2 animate-pulse rounded-full bg-linear-to-tr from-indigo-500/30 via-blue-500/25 to-cyan-400/30 blur-xl" />

        {/* Outer Dashed Orbit */}
        <svg
          className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] text-zinc-300 dark:text-zinc-700"
          viewBox="0 0 128 128"
          fill="none"
        >
          <circle
            cx="64"
            cy="64"
            r="60"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Primary Gradient Arc */}
        <svg
          className="absolute inset-0 h-full w-full animate-[spin_1.5s_cubic-bezier(0.65,0,0.35,1)_infinite]"
          viewBox="0 0 128 128"
          fill="none"
        >
          <defs>
            <linearGradient
              id="loader-arc-primary"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="50%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="64"
            cy="64"
            r="50"
            stroke="url(#loader-arc-primary)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="175 140"
          />
        </svg>

        {/* Inner Counter-Rotating Accent Arc */}
        <svg
          className="absolute inset-0 h-full w-full animate-[spin_2.2s_linear_infinite_reverse]"
          viewBox="0 0 128 128"
          fill="none"
        >
          <circle
            cx="64"
            cy="64"
            r="41"
            stroke="#06b6d4"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="60 200"
          />
        </svg>

        {/* Center Gradient Brand Emblem */}
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-xl ring-4 shadow-indigo-500/30 ring-white/80 dark:ring-zinc-950/80"
        >
          <span className="text-2xl font-black tracking-tighter">R</span>
        </motion.div>
      </div>

      {/* Typography & Sleek Progress Bar */}
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex items-baseline gap-0.5">
          <span className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white">
            Resume
          </span>
          <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-lg font-extrabold tracking-tight text-transparent dark:from-indigo-400 dark:to-cyan-400">
            .AI
          </span>
        </div>

        {/* Gliding Progress Track */}
        <div className="relative h-1.5 w-44 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800/80">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "220%" }}
            transition={{
              duration: 1.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-1/2 rounded-full bg-linear-to-r from-indigo-500 via-blue-500 to-cyan-400"
          />
        </div>

        <p className="font-mono text-[11px] font-semibold tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
          {text}
        </p>
      </div>
    </div>
  );
};

// Full Page Wrapper
export const PageLoader = ({ text }: { text?: string }) => {
  return (
    <div className="bg-background/95 fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-hidden backdrop-blur-xl">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_40%,transparent_100%)]" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-linear-to-tr from-indigo-500/15 via-blue-500/15 to-cyan-400/15 blur-3xl" />
      <LogoLoader text={text} />
    </div>
  );
};

export default PageLoader;
