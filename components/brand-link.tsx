import Link from "next/link";

export function BrandLink() {
  return (
    <Link
      href="/"
      aria-label="Resume.AI home"
      className="group flex w-fit items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <span
        aria-hidden="true"
        className="relative flex size-9 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500 text-lg font-black tracking-tighter text-white shadow-md shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
      >
        R
        <span className="absolute inset-0 bg-linear-to-tr from-white/0 via-white/25 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none" />
      </span>
      <span className="flex items-baseline gap-0.5 text-xl font-extrabold tracking-tight">
        <span className="text-zinc-900 dark:text-white">Resume</span>
        <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
          .AI
        </span>
      </span>
    </Link>
  );
}
