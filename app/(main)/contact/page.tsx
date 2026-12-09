"use client";

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import { Contact } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const ContactUs = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const showFetchError = (text: string) =>
    toast.error(text, {
      action: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formRef = e.currentTarget;
    try {
      const formData = new FormData(e.currentTarget);

      const { name, email, message } = Object.fromEntries(
        formData.entries(),
      ) as Record<string, string>;

      const res = await Contact(name, email, message);

      if (res?.success) {
        setIsSuccess(true);
        formRef.reset();
        toast.success("Message sent successfully!");
      } else {
        showFetchError(res?.error || "Submission failed!");
      }
    } catch {
      showFetchError("Something went wrong!");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setIsSuccess(false), 4000);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden py-8 md:py-14">
      {/* Ambient Backdrop */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_15%,#000_50%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[700px] -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/15 via-blue-500/15 to-cyan-500/15 blur-3xl" />

      <div className="mx-auto max-w-7xl space-y-10 px-6">
        {/* Top Header */}
        <header className="space-y-4 border-b border-zinc-200/70 pb-8 dark:border-white/10">
          <button
            onClick={() => router.back()}
            className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back
          </button>

          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/8 px-3 py-1">
                <MessageSquare className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                <span className="font-mono text-[10px] font-bold tracking-wider text-indigo-700 uppercase dark:text-indigo-300">
                  Support &amp; Feedback
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl dark:text-white">
                Get in{" "}
                <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
                  Touch
                </span>
              </h1>
            </div>
            <p className="text-muted-foreground max-w-md text-sm sm:text-base">
              Have a question about ATS scoring, account access, or feature
              requests? Send us a direct note.
            </p>
          </div>
        </header>

        {/* Main Asymmetric 12-Col Grid */}
        <main className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Form Column (7 cols) */}
          <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white/90 p-6 shadow-xl shadow-zinc-950/5 backdrop-blur-xl sm:p-8 lg:col-span-7 dark:border-white/10 dark:bg-zinc-900/70">
            {isSuccess && (
              <div className="animate-in fade-in absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 p-8 text-center backdrop-blur-md duration-300 dark:bg-zinc-950/95">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground mt-2 max-w-sm text-sm">
                  Thanks for reaching out. We&apos;ll review your note and get
                  back to you shortly.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Kunal Kumar"
                    className="w-full rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-3 text-sm font-medium text-zinc-900 transition-all outline-none [-webkit-text-fill-color:inherit] placeholder:text-zinc-400 autofill:transition-[background-color] autofill:duration-[5000s] autofill:[-webkit-text-fill-color:#000] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:autofill:[-webkit-text-fill-color:#fff] dark:focus:border-indigo-400"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-3 text-sm font-medium text-zinc-900 transition-all outline-none [-webkit-text-fill-color:inherit] placeholder:text-zinc-400 autofill:transition-[background-color] autofill:duration-[5000s] autofill:[-webkit-text-fill-color:#000] focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:autofill:[-webkit-text-fill-color:#fff] dark:focus:border-indigo-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 text-sm leading-relaxed font-medium text-zinc-900 transition-all outline-none [-webkit-text-fill-color:inherit] placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-blue-500 active:scale-[0.99] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" /> Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" /> Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Info Column (5 cols) */}
          <section className="space-y-4 lg:col-span-5">
            {/* Direct Email Card */}
            <a
              href="mailto:kunal.codes24@gmail.com"
              className="group block rounded-[2rem] border border-zinc-200/80 bg-white/85 p-6 shadow-xs backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/70"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-400/15 dark:text-indigo-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                      Direct Email
                    </p>
                    <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                      kunal.codes24@gmail.com
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Click to open your mail client
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
              </div>
            </a>

            {/* Response Time Card */}
            <div className="rounded-[2rem] border border-zinc-200/80 bg-white/85 p-6 shadow-xs backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                    Typical Response Time
                  </p>
                  <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                    Within 24–48 Hours
                  </h2>
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    All support requests and bug reports are reviewed directly
                    by the maintainer.
                  </p>
                </div>
              </div>
            </div>

            {/* Privacy & Helpful Links Card */}
            <div className="rounded-[2rem] border border-zinc-200/80 bg-zinc-950 p-6 text-white shadow-xl dark:border-white/10 dark:bg-zinc-900/90">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase">
                  Policies &amp; Documentation
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Looking for details on how we handle resume data and privacy?
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Privacy Policy
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
                <Link
                  href="/termsandcondition"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Terms of Service
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ContactUs;
