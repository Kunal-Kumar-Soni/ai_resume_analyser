import { Gauge, Sparkles, Zap } from "lucide-react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";

type AnalysisScoreProps = {
  score: number | null;
  model: string | null;
};

export function AnalysisScore({ score, model }: AnalysisScoreProps) {
  const percentage = score === null ? null : Math.min(100, Math.max(0, score));
  const isStrongMatch = percentage !== null && percentage > 70;
  const modelLabel =
    model === "groq" ? "Groq LPU" : model === "gemini" ? "Gemini" : model;
  const ModelIcon = model === "groq" ? Zap : Sparkles;

  return (
    <section
      aria-labelledby="analysis-score-title"
      className="rounded-[2rem] border border-zinc-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-xl sm:p-6 dark:border-white/10 dark:bg-zinc-900/70"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
          <Gauge aria-hidden="true" className="size-5" />
        </div>
        <h2
          id="analysis-score-title"
          className="text-lg font-extrabold tracking-tight text-zinc-950 dark:text-white"
        >
          ATS score
        </h2>
      </div>

      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <div
          role={percentage === null ? undefined : "meter"}
          aria-labelledby={
            percentage === null ? undefined : "analysis-score-title"
          }
          aria-valuemin={percentage === null ? undefined : 0}
          aria-valuemax={percentage === null ? undefined : 100}
          aria-valuenow={percentage ?? undefined}
          aria-valuetext={percentage === null ? undefined : `${percentage}%`}
          className="grid size-36 place-items-center rounded-full bg-zinc-100 p-2 dark:bg-white/10"
          style={
            percentage === null
              ? undefined
              : {
                  backgroundImage: `conic-gradient(var(--color-indigo-600), var(--color-cyan-500) ${percentage}%, transparent ${percentage}%)`,
                }
          }
        >
          <div className="grid size-full place-items-center rounded-full bg-white dark:bg-zinc-900">
            {percentage === null ? (
              <span aria-hidden="true" className="text-4xl text-zinc-400">
                —
              </span>
            ) : (
              <div className="flex items-baseline gap-0.5 font-extrabold text-zinc-950 tabular-nums dark:text-white">
                <NumberTicker
                  value={percentage}
                  className="text-4xl font-extrabold tracking-tight motion-reduce:hidden"
                />
                <span className="hidden text-4xl tracking-tight motion-reduce:inline">
                  {percentage}
                </span>
                <span className="text-base text-zinc-500 dark:text-zinc-400">
                  %
                </span>
              </div>
            )}
          </div>
        </div>

        {percentage === null ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            No ATS score available
          </p>
        ) : (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
              isStrongMatch
                ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                : "bg-amber-500/10 text-amber-800 dark:text-amber-300",
            )}
          >
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-current"
            />
            {isStrongMatch ? "Strong match" : "Room to improve"}
          </span>
        )}
      </div>

      {modelLabel && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-4 dark:border-white/10">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            Analysis model
          </span>
          <span
            className={cn(
              "inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold wrap-anywhere",
              model === "groq"
                ? "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                : "bg-cyan-500/10 text-cyan-800 dark:text-cyan-300",
            )}
          >
            <ModelIcon aria-hidden="true" className="size-3.5 shrink-0" />
            {modelLabel}
          </span>
        </div>
      )}
    </section>
  );
}
