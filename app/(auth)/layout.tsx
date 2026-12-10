import type { ReactNode } from "react";

import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { BrandLink } from "@/components/brand-link";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-clip">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 mask-[radial-gradient(ellipse_85%_75%_at_50%_15%,#000_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[min(48rem,115vw)] -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/15 via-blue-500/15 to-cyan-500/15 blur-3xl dark:from-indigo-500/20 dark:to-cyan-500/10"
      />

      <header className="w-full px-4 pt-3 sm:px-6">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-2 sm:px-6">
          <BrandLink />
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/"
              aria-label="Back to home"
              className="inline-flex items-center gap-1.5 rounded text-xs font-semibold text-zinc-600 transition-colors outline-none hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-300 dark:hover:text-indigo-300"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span>Home</span>
            </Link>
            <AnimatedThemeToggler
              type="button"
              duration={600}
              className="flex size-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-200/80 bg-white/70 text-zinc-700 transition-colors outline-none hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 [&_svg]:size-4"
            />
          </div>
        </div>
      </header>

      <main className="grid flex-1 place-items-center px-4 pt-5 pb-10 sm:px-6 sm:pt-6 sm:pb-12">
        <div className="w-full max-w-120">{children}</div>
      </main>
    </div>
  );
}
