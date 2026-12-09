"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

import { AnimatedThemeToggler } from "../ui/animated-theme-toggler";
import { Button } from "../ui/button";
import UserProfile from "./UserProfile";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Security", href: "/#security" },
  { label: "Reviews", href: "/#testimonials" },
];

const Navbar = () => {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMobileOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      const targetId = href.slice(2);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 transition-all duration-300 sm:px-6">
      <nav
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-6",
          scrolled
            ? "border border-zinc-200/80 bg-white/80 shadow-lg shadow-zinc-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/80 dark:shadow-black/30"
            : "border border-transparent bg-transparent backdrop-blur-none",
        )}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-105">
            <span className="text-lg font-black tracking-tighter">R</span>
            <div className="absolute inset-0 bg-linear-to-tr from-white/0 via-white/25 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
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

        {/* Center Navigation Links (Desktop) */}
        <div className="hidden items-center gap-1 rounded-full border border-zinc-200/70 bg-zinc-100/60 p-1 backdrop-blur-md md:flex dark:border-white/10 dark:bg-white/5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-zinc-600 transition-all hover:bg-white hover:text-zinc-950 hover:shadow-xs dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/70 bg-white/70 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10">
            <AnimatedThemeToggler
              duration={600}
              className="flex h-full w-full cursor-pointer items-center justify-center [&_svg]:h-4 [&_svg]:w-4"
            />
          </div>

          {user && !isLoading ? (
            <div className="flex items-center gap-2.5">
              {pathname !== "/fileshare" && (
                <Button
                  size="sm"
                  onClick={() => router.push("/fileshare")}
                  className="hidden h-9 cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-4 text-xs font-bold text-white shadow-md shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-blue-500 sm:inline-flex"
                >
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                  Analyze Resume
                </Button>
              )}
              <UserProfile />
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/signin")}
                className="h-9 cursor-pointer rounded-xl px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10"
              >
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => router.push("/signup")}
                className="h-9 cursor-pointer rounded-xl bg-zinc-900 px-4 text-xs font-bold text-white shadow-md transition-all hover:bg-zinc-800 active:scale-95 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Get Started
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-200/70 bg-white/70 text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-zinc-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-zinc-950/95">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-3 border-t border-zinc-200/70 pt-3 dark:border-white/10">
            {user && !isLoading ? (
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  router.push("/fileshare");
                }}
                className="w-full cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 font-bold text-white"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Open Workspace
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setMobileOpen(false);
                    router.push("/signin");
                  }}
                  className="cursor-pointer rounded-xl font-semibold"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    router.push("/signup");
                  }}
                  className="cursor-pointer rounded-xl bg-zinc-900 font-bold text-white dark:bg-white dark:text-zinc-950"
                >
                  Get Started
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
