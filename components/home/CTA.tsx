"use client";

import { useRouter } from "next/navigation";

import { ArrowRight, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const CTA = () => {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  const handleAction = () => {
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

  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-zinc-200/80 bg-zinc-950 px-6 py-14 text-center text-white shadow-2xl sm:px-12 md:py-20 dark:border-white/10 dark:bg-zinc-900/90">
          {/* Ambient Glows */}
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-2/3 -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/30 via-blue-500/25 to-cyan-400/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
                Ready in Under 30 Seconds
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Stop Sending Generic Resumes.
            </h2>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Run your PDF through Resume.AI today, fix missing keywords before
              applying, and walk into your next interview with confidence.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Button
                disabled={isLoading}
                onClick={handleAction}
                size="lg"
                className="group h-13 w-full cursor-pointer rounded-2xl bg-white px-8 text-sm font-bold text-zinc-950 shadow-xl transition-all hover:bg-zinc-100 active:scale-95 sm:w-auto"
              >
                {user ? "Go to Workspace" : "Get Started for Free"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
