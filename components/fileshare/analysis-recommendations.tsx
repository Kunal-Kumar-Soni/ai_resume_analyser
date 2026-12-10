import { useId } from "react";
import Markdown from "react-markdown";

import { WandSparkles } from "lucide-react";

export function AnalysisRecommendations({ result }: { result: string | null }) {
  const titleId = useId();
  const text = result?.trim() ?? "";
  const pointsMatch = /\*{0,2}IMPROVEMENT POINTS\*{0,2}\s*:\*{0,2}/i.exec(text);
  const feedback = (
    pointsMatch ? text.slice(pointsMatch.index + pointsMatch[0].length) : text
  )
    .trim()
    .replace(/^[ \t]*•[ \t]*/gm, "- ");

  return (
    <section
      aria-labelledby={titleId}
      className="min-w-0 rounded-[2rem] border border-zinc-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-xl sm:p-7 dark:border-white/10 dark:bg-zinc-900/70"
    >
      <div className="mb-5 flex items-center gap-3 border-b border-zinc-200/70 pb-5 dark:border-white/10">
        <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
          <WandSparkles aria-hidden="true" className="size-5" />
        </div>
        <h2
          id={titleId}
          className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
        >
          Improvement recommendations
        </h2>
      </div>

      <div className="space-y-4 text-base leading-relaxed wrap-anywhere text-zinc-700 dark:text-zinc-200 [&_a]:text-indigo-700 [&_a]:underline dark:[&_a]:text-indigo-300 [&_h1]:font-bold [&_h2]:font-bold [&_h3]:font-bold [&_li]:pl-1 [&_li_p+p]:mt-2 [&_li+li]:mt-4 [&_li::marker]:font-bold [&_li::marker]:text-indigo-600 dark:[&_li::marker]:text-indigo-400 [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:overflow-x-auto [&_strong]:font-bold [&_strong]:text-zinc-950 dark:[&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5">
        {feedback ? (
          <Markdown skipHtml disallowedElements={["img"]}>
            {feedback}
          </Markdown>
        ) : (
          <p>No recommendations were saved for this report.</p>
        )}
      </div>
    </section>
  );
}
