import Image from "next/image";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

import { Marquee } from "../ui/marquee";

const reviews = [
  {
    name: "Rohit Singh",
    role: "Software Engineer",
    score: "92% ATS",
    body: "The resume feedback felt personalized and well matched to my job role. The suggestions were clear, practical, and useful for improving my resume.",
    img: "https://media.istockphoto.com/id/543653998/photo/thumbs-up.jpg?s=2048x2048&w=is&k=20&c=c012xQqclOoifYZeFHyGPUURdSUV4Sr7TXII9eQI6S8=",
  },
  {
    name: "Neha Verma",
    role: "HR Executive",
    score: "95% ATS",
    body: "From a recruiter’s perspective, the resume analysis felt accurate and relevant. It highlighted strengths clearly and pointed out common gaps that candidates often miss.",
    img: "https://images.unsplash.com/photo-1696960181436-1b6d9576354e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0",
  },
  {
    name: "Amit Sharma",
    role: "Frontend Developer",
    score: "89% ATS",
    body: "This platform helped improve my resume structure and overall clarity. The AI suggestions were practical, easy to follow, and didn’t feel generic or overcomplicated.",
    img: "https://media.istockphoto.com/id/1397127604/photo/asian-businessman-portrait-looking-at-camera-smiling-and-laughing.jpg?s=2048x2048&w=is&k=20&c=rACBrsu0PEDmrgQDpMAfohfJN7cFVHkpIBwl9qF0lCY=",
  },
  {
    name: "Priya Mehta",
    role: "Data Analyst",
    score: "91% ATS",
    body: "The insights helped me tailor my resume for analytics roles. It pointed out missing skills and improved keyword usage, which made the resume more relevant.",
    img: "https://images.unsplash.com/photo-1634316887741-93ff860c6854?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0",
  },
  {
    name: "Rahul Kapoor",
    role: "Product Manager",
    score: "94% ATS",
    body: "The AI suggestions helped me focus more on impact and achievements. It improved how my responsibilities were presented and made the resume stronger overall.",
    img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=880&auto=format&fit=crop",
  },
];

const ReviewCard = ({
  img,
  name,
  role,
  score,
  body,
}: {
  img: string;
  name: string;
  role: string;
  score: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "relative flex h-full w-80 flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300",
        "border-zinc-200/80 bg-white/85 shadow-xs hover:border-indigo-500/30 hover:shadow-md",
        "dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-indigo-400/30",
      )}
    >
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
            {score}
          </span>
        </div>

        <blockquote className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          &ldquo;{body}&rdquo;
        </blockquote>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-zinc-200/60 pt-4 dark:border-white/10">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-zinc-200 dark:border-white/15">
          <Image
            className="object-cover"
            fill
            sizes="36px"
            alt={name}
            src={img}
          />
        </div>
        <div className="flex flex-col">
          <figcaption className="text-sm font-bold text-zinc-950 dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {role}
          </p>
        </div>
      </div>
    </figure>
  );
};

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden py-16 md:py-24"
    >
      <div className="mx-auto mb-12 max-w-2xl px-6 text-center">
        <p className="mb-3 font-mono text-xs font-bold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
          Trusted by Job Seekers
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl dark:text-white">
          What Candidates &amp;{" "}
          <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
            Recruiters Say
          </span>
        </h2>
      </div>

      <div className="relative mx-auto flex max-w-7xl overflow-hidden">
        <Marquee repeat={2} pauseOnHover className="[--duration:34s]">
          {reviews.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </Marquee>

        {/* Edge Gradient Fade Masks */}
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-linear-to-r to-transparent" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-linear-to-l to-transparent" />
      </div>
    </section>
  );
}
