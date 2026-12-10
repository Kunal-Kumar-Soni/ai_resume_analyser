import Link from "next/link";

import {
  AlertCircle,
  ArrowLeft,
  FileSearch,
  FileText,
  History,
  Plus,
  RotateCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { AnalysisRecommendations } from "./analysis-recommendations";
import { AnalysisScore } from "./analysis-score";

type SavedReport = {
  title: string | null;
  model_selection: string | null;
  result: string | null;
};

export type ReportState =
  | { status: "loading" | "not-found" | "error" }
  | { status: "ready"; report: SavedReport };

function ReportPanels({ report }: { report: SavedReport }) {
  const result = report.result?.trim() ?? "";
  const scoreMatch = result.replace(/\*/g, "").match(/ATS SCORE\s*:\s*(\d+)/i);
  const score = scoreMatch ? Number(scoreMatch[1]) : null;

  return (
    <div className="space-y-5">
      <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/80 px-4 py-3 shadow-xs sm:px-5 dark:border-white/10 dark:bg-zinc-900/70">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
          <FileText aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
            Analyzed resume
          </p>
          <p className="text-sm font-bold wrap-anywhere text-zinc-950 sm:text-base dark:text-white">
            {report.title?.trim() || "Untitled resume"}
          </p>
        </div>
      </div>

      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] lg:gap-6">
        <AnalysisScore score={score} model={report.model_selection} />
        <AnalysisRecommendations result={report.result} />
      </div>
    </div>
  );
}

function ReportPlaceholder({
  status,
  onRetry,
}: {
  status: "loading" | "not-found" | "error";
  onRetry: () => void;
}) {
  if (status === "loading") {
    return (
      <div
        role="status"
        className="grid gap-5 lg:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] lg:gap-6"
      >
        <span className="sr-only">Loading analysis report</span>
        <div
          aria-hidden="true"
          className="min-h-52 rounded-[2rem] border border-zinc-200/80 bg-white/75 motion-safe:animate-pulse dark:border-white/10 dark:bg-zinc-900/70"
        />
        <div
          aria-hidden="true"
          className="min-h-64 rounded-[2rem] border border-zinc-200/80 bg-white/75 motion-safe:animate-pulse dark:border-white/10 dark:bg-zinc-900/70"
        />
      </div>
    );
  }

  const hadError = status === "error";
  const Icon = hadError ? AlertCircle : FileSearch;

  return (
    <section className="flex flex-col items-center rounded-[2rem] border border-zinc-200/80 bg-white/85 px-5 py-12 text-center shadow-sm backdrop-blur-xl sm:py-16 dark:border-white/10 dark:bg-zinc-900/70">
      <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
        {hadError ? "Couldn’t load this report" : "Report not found"}
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {hadError
          ? "Try loading the analysis again."
          : "This link may be invalid or the report may have been deleted."}
      </p>
      {hadError ? (
        <Button
          type="button"
          onClick={onRetry}
          className="mt-5 h-10 cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 font-bold text-white shadow-md shadow-indigo-500/20 hover:from-indigo-700 hover:to-blue-700"
        >
          <RotateCw aria-hidden="true" className="size-4" />
          Try again
        </Button>
      ) : (
        <Button
          asChild
          className="mt-5 h-10 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 font-bold text-white shadow-md shadow-indigo-500/20 hover:from-indigo-700 hover:to-blue-700"
        >
          <Link href="/fileshare">
            <Plus aria-hidden="true" className="size-4" />
            New analysis
          </Link>
        </Button>
      )}
    </section>
  );
}

export function AnalysisReport({
  state,
  onRetry,
}: {
  state: ReportState;
  onRetry: () => void;
}) {
  return (
    <main className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden py-8 md:py-12">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_15%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[min(44rem,115vw)] -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/15 via-blue-500/15 to-cyan-500/15 blur-3xl"
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 md:space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/70 pb-6 dark:border-white/10">
          <div className="space-y-2">
            <Link
              href="/fileshare"
              replace
              className="group inline-flex items-center gap-2 rounded font-mono text-[11px] font-semibold tracking-wider text-zinc-600 uppercase transition-colors hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-zinc-400 dark:hover:text-indigo-300"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:-translate-x-1 motion-reduce:transform-none"
              />
              Back to workspace
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Analysis{" "}
              <span className="bg-linear-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
                Report
              </span>
            </h1>
          </div>

          <Button
            asChild
            variant="outline"
            className="h-10 rounded-xl border-zinc-200/80 bg-white/80 px-4 text-xs font-bold text-zinc-800 shadow-xs backdrop-blur-md hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
          >
            <Link href="/fileshare/history">
              <History
                aria-hidden="true"
                className="size-3.5 text-indigo-600 dark:text-indigo-400"
              />
              Saved history
            </Link>
          </Button>
        </header>

        {state.status === "ready" ? (
          <ReportPanels report={state.report} />
        ) : (
          <ReportPlaceholder status={state.status} onRetry={onRetry} />
        )}
      </div>
    </main>
  );
}
