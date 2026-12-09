"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AiFillSound } from "react-icons/ai";
import { FaArrowRight } from "react-icons/fa";

import { useRouter } from "next/navigation";

import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  FileText,
  FolderClock,
  Plus,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import PageLoader from "@/components/ui/custom-animated-loader";
import { NumberTicker } from "@/components/ui/number-ticker";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { useAuth } from "@/hooks/useAuth";
import { supabaseClient } from "@/lib/supabaseClient";
import { cn } from "@/lib/utils";

type getDataType = {
  created_at: string;
  id: number;
  title: string;
  job_description: string;
  model_selection: string;
  result: string;
  user_id: string;
};

const SCORE_RADIUS = 44;
const SCORE_CIRCUMFERENCE = 2 * Math.PI * SCORE_RADIUS;

const Page = () => {
  const [getAllData, setGetAllData] = useState<getDataType[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeId, setActiveId] = useState<number | null>(null);
  const resultSectionRef = useRef<HTMLDivElement>(null);

  // Voice
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();

  const showFetchError = (text: string) =>
    toast.error(text, {
      action: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });

  const fetchData = useCallback(async () => {
    if (!user?.id) return;
    try {
      const { data: allData, error } = await supabaseClient
        .from("resumeai")
        .select("*")
        .eq("user_id", user.id)
        .not("result", "is", null)
        .neq("result", "")
        .order("created_at", { ascending: false });

      if (error) {
        showFetchError("Unable to load your resume history.");
        return;
      }

      if (allData && allData.length > 10) {
        const oldestItem = allData[allData.length - 1];

        const { error: deleteError } = await supabaseClient
          .from("resumeai")
          .delete()
          .eq("id", oldestItem.id);

        if (deleteError) {
          showFetchError("Cleanup failed. Please refresh.");
        }
      }

      if (allData && allData.length > 0) {
        setGetAllData(allData as getDataType[]);
        if (activeId === null) {
          setActiveId(allData[0].id);
        }
      } else {
        setGetAllData([]);
      }
    } catch {
      showFetchError("Unable to load your resume history.");
    } finally {
      setLoading(false);
    }
  }, [user?.id, activeId]);

  useEffect(() => {
    if (!user?.id) return;
    fetchData();
    const channel = supabaseClient
      .channel(`user-sync-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "resumeai",
          filter: `user_id=eq.${user.id}`,
        },
        () => fetchData(),
      )
      .subscribe();
    return () => {
      supabaseClient.removeChannel(channel);
    };
  }, [user?.id, fetchData]);

  const getSingleData = useMemo(() => {
    return getAllData?.find((data) => data.id === activeId) || null;
  }, [getAllData, activeId]);

  const parsedData = useMemo(() => {
    const text = getSingleData?.result || "";
    const scoreMatch = text.match(/ATS SCORE[:\s]*(\d+)/i);
    const scoreVal = scoreMatch ? scoreMatch[1] : null;

    const pointsSplit = text.split(/IMPROVEMENT POINTS:/i);
    const rawPoints = pointsSplit.length > 1 ? pointsSplit[1].trim() : text;

    const formatted = rawPoints
      ?.replace(/\*\*/g, "")
      ?.split("\n")
      ?.filter(Boolean)
      ?.map((l) =>
        l.includes(":")
          ? l.replace(/(^.*?):/, (m) => `${m.toUpperCase()}⮕ `)
          : l,
      )
      ?.join("\n\n");

    return { score: scoreVal, points: formatted };
  }, [getSingleData]);

  const handleDelete = async (id: number) => {
    try {
      const { error } = await supabaseClient
        .from("resumeai")
        .delete()
        .eq("id", id);
      if (error) {
        showFetchError("Failed to delete resume.");
        return;
      }
      const updated = getAllData?.filter((item) => item.id !== id) || null;
      setGetAllData(updated);
      if (activeId === id)
        setActiveId(updated && updated.length > 0 ? updated[0].id : null);
      toast.success("Resume report deleted");
    } catch {
      showFetchError("Failed to delete resume.");
    }
  };

  useEffect(() => {
    if (!authLoading && !user) router.push("/");
  }, [user, authLoading, router]);

  const handleSelection = (id: number) => {
    setActiveId(id);
    resultSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const getVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    return voices.find((v) => v.lang === "hi-IN") || null;
  };

  const speakText = () => {
    const text = parsedData?.points;
    if (!text) {
      showFetchError("No content available for narration");
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "hi-IN";
    const hindiVoice = getVoice();
    if (hindiVoice) utterance.voice = hindiVoice;

    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }, []);

  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [activeId]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  if (loading || authLoading) return <PageLoader />;

  const numericScore = parsedData.score ? parseInt(parsedData.score, 10) : 0;
  const clampedScore = Math.max(0, Math.min(100, numericScore));
  const strokeDashoffset =
    SCORE_CIRCUMFERENCE - (clampedScore / 100) * SCORE_CIRCUMFERENCE;
  const isOptimal = numericScore > 70;

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden py-8 md:py-12">
      {/* Ambient Backdrop */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_15%,#000_50%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[700px] -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/15 via-blue-500/15 to-cyan-500/15 blur-3xl" />

      <div className="mx-auto max-w-7xl space-y-8 px-6">
        {/* Top Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/70 pb-6 dark:border-white/10">
          <div className="space-y-2">
            <button
              onClick={() => router.replace("/fileshare")}
              className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Back to Workspace
            </button>

            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              History{" "}
              <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
                Vault
              </span>
            </h1>
          </div>

          <Button
            onClick={() => router.push("/fileshare")}
            className="h-10 cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-4 text-xs font-bold text-white shadow-md shadow-indigo-500/20 transition-all hover:from-indigo-500 hover:to-blue-500"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            New Analysis
          </Button>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: History Stack */}
          <div className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur-xl lg:col-span-4 dark:border-white/10 dark:bg-zinc-900/70">
            <div className="flex items-center justify-between border-b border-zinc-200/70 px-6 py-4 dark:border-white/10">
              <div className="flex items-center gap-2">
                <FolderClock className="h-4 w-4 text-indigo-500" />
                <p className="font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase dark:text-zinc-300">
                  Saved Audits
                </p>
              </div>
              <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                {getAllData?.length || 0}/10
              </span>
            </div>

            <div className="space-y-2.5 p-4">
              {getAllData && getAllData.length > 0 ? (
                getAllData.map((data, index) => {
                  const isActive = activeId === data.id;
                  return (
                    <div
                      key={data.id}
                      onClick={() => handleSelection(data.id)}
                      className={cn(
                        "group flex cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 transition-all duration-200",
                        isActive
                          ? "border-indigo-500/40 bg-indigo-500/8 shadow-xs dark:border-indigo-400/40 dark:bg-indigo-500/12"
                          : "border-zinc-200/70 bg-transparent hover:border-zinc-300 hover:bg-zinc-50/80 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5",
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold",
                          isActive
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3
                          className={cn(
                            "truncate text-sm font-bold",
                            isActive
                              ? "text-zinc-950 dark:text-white"
                              : "text-zinc-700 dark:text-zinc-300",
                          )}
                        >
                          {data.title}
                        </h3>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="font-mono text-[10px] font-semibold text-indigo-600 uppercase dark:text-indigo-400">
                            {data.model_selection === "groq"
                              ? "Groq"
                              : "Gemini"}
                          </span>
                          <span className="text-zinc-300 dark:text-zinc-700">
                            ·
                          </span>
                          <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                            {data?.job_description || "Standard Analysis"}
                          </p>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all",
                          isActive
                            ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                            : "text-zinc-400 opacity-0 group-hover:opacity-100",
                        )}
                      >
                        <FaArrowRight className="h-2.5 w-2.5" />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800">
                    <FileText className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">
                    No saved analyses yet
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Upload your first resume to see your history here.
                  </p>
                  <Button
                    size="sm"
                    onClick={() => router.push("/fileshare")}
                    className="mt-4 cursor-pointer rounded-xl bg-indigo-600 text-xs font-bold text-white hover:bg-indigo-500"
                  >
                    Analyze Resume
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Report Viewer */}
          <div
            ref={resultSectionRef}
            className="scroll-mt-24 space-y-6 lg:col-span-8"
          >
            {getSingleData ? (
              <>
                {/* Header Summary + Voice & Delete Toolbar */}
                <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-zinc-200/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:flex-row sm:items-center dark:border-white/10 dark:bg-zinc-900/70">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-zinc-600 uppercase dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                        <Calendar className="h-3 w-3" />
                        {new Date(
                          getSingleData.created_at,
                        ).toLocaleDateString()}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase",
                          getSingleData.model_selection === "groq"
                            ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                            : "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
                        )}
                      >
                        {getSingleData.model_selection === "groq" ? (
                          <Zap className="h-3 w-3" />
                        ) : (
                          <Sparkles className="h-3 w-3" />
                        )}
                        {getSingleData.model_selection === "groq"
                          ? "Groq LPU"
                          : "Gemini"}
                      </span>
                    </div>
                    <h2 className="truncate text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                      {getSingleData.title}
                    </h2>
                  </div>

                  {/* Voice & Delete Controls */}
                  <div className="flex shrink-0 items-center gap-2.5">
                    <Button
                      title="Voice Narration"
                      variant="outline"
                      onClick={speakText}
                      className={cn(
                        "h-10 cursor-pointer gap-2 rounded-xl px-4 text-xs font-bold transition-all active:scale-95",
                        isSpeaking
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-zinc-200/80 bg-white hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-950/60 dark:hover:bg-white/10",
                      )}
                    >
                      <AiFillSound
                        className={cn(
                          "h-4 w-4",
                          isSpeaking
                            ? "animate-pulse text-emerald-500"
                            : "text-indigo-500",
                        )}
                      />
                      <span>{isSpeaking ? "Stop Voice" : "Listen"}</span>
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button className="group flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-3.5 text-xs font-bold text-zinc-600 transition-all hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-600 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-300 dark:hover:border-red-500/40 dark:hover:text-red-400">
                          <Trash2 className="h-4 w-4 transition-transform group-hover:scale-105" />
                          <span className="hidden sm:inline">Delete</span>
                        </button>
                      </AlertDialogTrigger>

                      <AlertDialogContent className="rounded-[2rem] border border-zinc-200 shadow-2xl dark:border-zinc-800">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-xl font-bold text-slate-900 dark:text-slate-50">
                            Delete forever?
                          </AlertDialogTitle>

                          <AlertDialogDescription className="leading-relaxed text-slate-600 dark:text-zinc-400">
                            This will permanently remove{" "}
                            <span className="font-semibold text-slate-900 dark:text-zinc-100">
                              &quot;{getSingleData?.title || "this resume"}
                              &quot;
                            </span>
                            . You won&apos;t be able to recover this resume
                            data.
                          </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter className="mt-4 gap-2">
                          <AlertDialogCancel className="rounded-xl">
                            Cancel
                          </AlertDialogCancel>

                          <AlertDialogAction
                            onClick={() => handleDelete(getSingleData.id)}
                            className="rounded-xl bg-red-600 font-semibold text-white shadow-lg shadow-red-900/20 transition-colors hover:bg-red-700"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                {/* ATS Score Card */}
                <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white/85 p-8 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70">
                  <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />

                  {parsedData.score ? (
                    <div className="relative z-10 flex flex-col items-center justify-between gap-6 sm:flex-row">
                      <div className="flex items-center gap-6">
                        {/* Circular SVG Ring */}
                        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                          <svg
                            className="h-28 w-28 -rotate-90"
                            viewBox="0 0 104 104"
                          >
                            <circle
                              cx="52"
                              cy="52"
                              r={SCORE_RADIUS}
                              strokeWidth="8"
                              fill="none"
                              className="stroke-zinc-200 dark:stroke-zinc-800"
                            />
                            <circle
                              cx="52"
                              cy="52"
                              r={SCORE_RADIUS}
                              strokeWidth="8"
                              fill="none"
                              strokeLinecap="round"
                              strokeDasharray={SCORE_CIRCUMFERENCE}
                              strokeDashoffset={strokeDashoffset}
                              className={cn(
                                "transition-all duration-700 ease-out",
                                isOptimal
                                  ? "stroke-emerald-500"
                                  : "stroke-amber-500",
                              )}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <div className="flex items-baseline font-mono text-2xl font-black text-zinc-950 dark:text-white">
                              <NumberTicker
                                value={numericScore}
                                className="text-zinc-950 dark:text-white"
                              />
                              <span className="text-sm font-bold text-zinc-400">
                                %
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="font-mono text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
                            ATS Compatibility Score
                          </p>
                          <h3 className="text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                            {isOptimal
                              ? "Optimal ATS Alignment"
                              : "Room for Optimization"}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                isOptimal ? "bg-emerald-500" : "bg-amber-500",
                              )}
                            />
                            <span className="font-mono text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                              {isOptimal
                                ? "Strong match against ATS criteria"
                                : "Follow the optimization steps below"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-6 opacity-40">
                      <AlertCircle className="mb-2 h-6 w-6" />
                      <p className="font-mono text-xs font-bold tracking-widest uppercase">
                        No Score Available
                      </p>
                    </div>
                  )}
                </div>

                {/* Required Optimizations */}
                <div className="rounded-[2rem] border border-zinc-200/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-zinc-900/70">
                  <div className="mb-6 flex items-center gap-3.5 border-b border-zinc-200/70 pb-5 dark:border-white/10">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                        Required Optimizations
                      </h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Actionable AI recommendations tailored to this resume
                      </p>
                    </div>
                  </div>

                  <div className="relative pl-6">
                    <div className="absolute top-1 bottom-1 left-0 w-0.5 rounded-full bg-linear-to-b from-indigo-500 via-cyan-500 to-emerald-500" />
                    <TypingAnimation
                      key={`${activeId}-${parsedData.points?.length ?? 0}`}
                      className="text-sm leading-8 font-medium whitespace-pre-line text-zinc-700 dark:text-zinc-300"
                      duration={5}
                    >
                      {parsedData.points || "No Data available."}
                    </TypingAnimation>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-zinc-300/80 bg-white/60 p-10 text-center dark:border-white/10 dark:bg-zinc-900/40">
                <FolderClock className="mb-3 h-8 w-8 text-zinc-400" />
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                  Select a report to view details
                </h3>
                <p className="text-muted-foreground mt-1 max-w-sm text-sm">
                  Choose any saved analysis from the list on the left or run a
                  new resume check.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
