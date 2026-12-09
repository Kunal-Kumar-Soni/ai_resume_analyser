"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden border-t border-zinc-200/70 bg-zinc-50/50 dark:border-white/10 dark:bg-zinc-950/60">
      {/* Subtle Ambient Top Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-40 w-2/3 -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/10 via-blue-500/10 to-cyan-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105">
                <span className="text-lg font-black tracking-tighter">R</span>
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  Resume
                </span>
                <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-xl font-extrabold tracking-tight text-transparent dark:from-indigo-400 dark:to-cyan-400">
                  .AI
                </span>
              </div>
            </Link>

            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              Dual-engine AI resume auditing, real-time ATS compatibility
              scoring, and spoken career feedback built to get you shortlisted.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                All Systems Operational
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3 md:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
              Product
            </h3>
            <ul className="text-muted-foreground space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#features"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/#security"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Security
                </Link>
              </li>
              <li>
                <Link
                  href="/fileshare"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Analyzer Workspace
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="space-y-3 md:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
              Company
            </h3>
            <ul className="text-muted-foreground space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/termsandcondition"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
              Connect
            </h3>
            <p className="text-muted-foreground text-sm">
              Built by Kunal Kumar Soni. Follow along for updates and releases.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  label: "LinkedIn",
                  icon: <FaLinkedin size={16} />,
                  href: "https://www.linkedin.com/in/kunal-kumar-soni/",
                },
                {
                  label: "GitHub",
                  icon: <FaGithub size={16} />,
                  href: "https://github.com/Kunal-Kumar-Soni",
                },
                {
                  label: "X (Twitter)",
                  icon: <FaXTwitter size={16} />,
                  href: "https://x.com/kunalcodes_",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-white text-zinc-600 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:border-indigo-400/40 dark:hover:text-indigo-400"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/70 pt-8 text-xs sm:flex-row dark:border-white/10">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Resume.AI. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Powered by Gemini &amp; Groq AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
