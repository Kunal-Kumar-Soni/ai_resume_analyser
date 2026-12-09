"use client";

import { LuFingerprint, LuLock, LuShieldCheck } from "react-icons/lu";

import { Check, Shield } from "lucide-react";
import { motion } from "motion/react";

const securityPillars = [
  {
    id: 1,
    title: "Strict User-Scoped Data Isolation",
    icon: LuShieldCheck,
    badge: "Auth Guarded",
    description:
      "Every workspace route and saved resume record is authenticated via Supabase so only you can access your history and reports.",
  },
  {
    id: 2,
    title: "Passwordless Google OAuth Protection",
    icon: LuLock,
    badge: "OAuth 2.0",
    description:
      "Sign in effortlessly with Google OAuth to eliminate weak passwords and protect your account against unauthorized access.",
  },
  {
    id: 3,
    title: "Zero AI Model Training on Your Data",
    icon: LuFingerprint,
    badge: "100% Private",
    description:
      "Your resume content and career history stay private. Uploaded resumes are processed solely to generate your personal ATS insights.",
  },
];

const Security = () => {
  return (
    <section id="security" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Visual Trust Card */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-zinc-950 p-8 text-white shadow-2xl sm:p-10 lg:col-span-5 dark:border-white/10 dark:bg-zinc-900/80"
          >
            {/* Dot Backdrop */}
            <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-40" />
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />

            <div className="relative z-10 space-y-6">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-emerald-400 backdrop-blur-md">
                <Shield className="h-7 w-7" />
              </div>

              <div className="space-y-3">
                <p className="font-mono text-xs font-bold tracking-widest text-emerald-400 uppercase">
                  Privacy First Architecture
                </p>
                <h2 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
                  Bank-Level Security for Your Career Data.
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Your resume holds personal contact info and career history. We
                  protect every upload with encrypted transport and strict
                  authentication.
                </p>
              </div>

              <div className="space-y-2.5 border-t border-white/10 pt-6">
                {[
                  "Supabase authenticated sessions",
                  "Protected user-only report URLs",
                  "Auto-managed resume storage limits",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-xs font-medium text-zinc-300"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Stacked Security Pillars */}
          <div className="space-y-4 lg:col-span-7">
            {securityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group flex flex-col gap-4 rounded-3xl border border-zinc-200/80 bg-white/80 p-6 shadow-xs transition-all duration-300 hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/5 sm:flex-row sm:items-start dark:border-white/10 dark:bg-zinc-900/60"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-400/15 dark:text-indigo-400">
                    <Icon size={22} />
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                        {pillar.title}
                      </h3>
                      <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-zinc-600 uppercase dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                        {pillar.badge}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
