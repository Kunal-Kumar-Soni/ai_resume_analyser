"use client";

import React, { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileText,
  History,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

import { generateAiResumeFromGemini } from "@/actions/gemini";
import { generateAiResumeFromGroq } from "@/actions/groq";
import { Button } from "@/components/ui/button";
import PageLoader from "@/components/ui/custom-animated-loader";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/hooks/useAuth";
import { supabaseClient } from "@/lib/supabaseClient";
import { cn } from "@/lib/utils";

const PDFUploadSleek = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [extractedText, setExtractedText] = useState<string>("");
  const [jobDescription, setJobDescription] = useState<string>("");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [selectedModel, setSelectedModel] = useState<string>("groq");
  const [loading, setLoading] = useState<boolean>(false);

  const { user, isLoading } = useAuth();
  const router = useRouter();

  const showFetchError = (text: string) =>
    toast.error(text, {
      action: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });

  const processFile = async (selectedFile: File) => {
    if (!selectedFile || selectedFile.type !== "application/pdf") {
      showFetchError("Please upload a valid PDF file.");
      return;
    }
    setFile(selectedFile);
    setIsParsing(true);
    try {
      const { getPDFText } = await import("@/lib/getPDFText");
      const text = await getPDFText(selectedFile);
      if (text.trim() === "") {
        const toastId = toast.error("No text found in PDF.", {
          action: { label: "Cancel", onClick: () => toast.dismiss(toastId) },
        });
        setFile(null);
        return;
      }
      setExtractedText(text);
    } catch {
      showFetchError("Unable to parse data!");
      setFile(null);
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) processFile(selectedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) processFile(droppedFile);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setExtractedText("");
  };

  const cleanName = file?.name.replace(/\.[^/.]+$/, "") || "Untitled";
  const finalTitle = cleanName.endsWith(".pdf")
    ? cleanName
    : `${cleanName}.pdf`;

  const handleExecuteAnalysis = async () => {
    if (!extractedText) return;
    setLoading(true);

    try {
      let res;
      if (selectedModel === "gemini") {
        res = await generateAiResumeFromGemini(extractedText, jobDescription);
      } else {
        res = await generateAiResumeFromGroq(extractedText, jobDescription);
      }

      if (res.success) {
        const fetchid = crypto.randomUUID();
        const { error } = await supabaseClient
          .from("resumeai")
          .insert({
            job_description: jobDescription,
            model_selection: selectedModel,
            title: finalTitle,
            result: res.output,
            fetchid: fetchid,
          })
          .select("fetchid")
          .single();

        if (error) {
          showFetchError("Failed to save resume!");
          setLoading(false);
          return;
        }

        router.replace(`fileshare/${fetchid}`);
      } else {
        showFetchError(res?.error ?? "Analysis failed. Please try again!");
        setLoading(false);
      }
    } catch {
      showFetchError("Execution failed. Please try again!");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user && !isLoading) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || loading) {
    return <PageLoader />;
  }

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden py-8 md:py-12">
      {/* Ambient Backdrop */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 mask-[radial-gradient(ellipse_75%_55%_at_50%_15%,#000_50%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-175 -translate-x-1/2 rounded-full bg-linear-to-r from-indigo-500/15 via-blue-500/15 to-cyan-500/15 blur-3xl" />

      <div className="mx-auto max-w-7xl space-y-8 px-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/70 pb-6 dark:border-white/10">
          <div className="space-y-2">
            <button
              onClick={() => router.replace("/")}
              className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Back to Home
            </button>

            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
                Resume{" "}
                <span className="bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-400">
                  Workspace
                </span>
              </h1>
            </div>
          </div>

          <Button
            onClick={() => router.push("/fileshare/history")}
            variant="outline"
            className="h-10 cursor-pointer rounded-xl border-zinc-200/80 bg-white/80 px-4 text-xs font-bold text-zinc-800 shadow-xs backdrop-blur-md transition-all hover:bg-zinc-100 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
          >
            <History className="mr-2 h-3.5 w-3.5 text-indigo-500" />
            Saved History
          </Button>
        </div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Upload & Document Preview */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-bold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
                Step 01 · Upload PDF
              </p>
              <p className="text-muted-foreground text-sm sm:text-base">
                Drop your resume PDF below. Text is extracted cleanly in your
                browser before AI evaluation.
              </p>
            </div>

            {!file ? (
              <div className="group relative">
                <div
                  className={cn(
                    "pointer-events-none absolute -inset-1 rounded-[2rem] bg-linear-to-r from-indigo-500/20 via-blue-500/20 to-cyan-500/20 blur-xl transition-opacity duration-500",
                    isDragging
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-70",
                  )}
                />

                <label
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={cn(
                    "relative flex min-h-95 w-full cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-dashed bg-white/85 p-8 text-center shadow-sm backdrop-blur-xl transition-all duration-300 dark:bg-zinc-900/60",
                    isDragging
                      ? "scale-[1.01] border-indigo-500 bg-indigo-500/5 dark:border-indigo-400"
                      : "border-zinc-300/80 hover:border-indigo-500/50 dark:border-white/15 dark:hover:border-indigo-400/50",
                  )}
                >
                  <div className="space-y-6">
                    <div
                      className={cn(
                        "mx-auto flex h-18 w-18 items-center justify-center rounded-2xl border transition-all duration-300",
                        isDragging
                          ? "scale-110 border-indigo-500 bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                          : "border-zinc-200/80 bg-zinc-50 text-indigo-600 group-hover:scale-105 group-hover:border-indigo-500/30 dark:border-white/10 dark:bg-zinc-800/80 dark:text-indigo-400",
                      )}
                    >
                      <Upload className="h-7 w-7" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                        {isDragging
                          ? "Drop your resume here"
                          : "Select or drag your PDF resume"}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {isDragging
                          ? "Release to parse file"
                          : "Drag & drop or"}{" "}
                        {!isDragging && (
                          <span className="font-semibold text-indigo-600 underline decoration-indigo-500/40 underline-offset-4 dark:text-indigo-400">
                            browse from device
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-600 uppercase dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                        <FileCheck2 className="h-3.5 w-3.5 text-emerald-500" />
                        PDF Format
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-600 uppercase dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                        <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                        Private Parsing
                      </span>
                    </div>
                  </div>

                  <input
                    onChange={handleFileChange}
                    type="file"
                    className="hidden"
                    accept=".pdf"
                  />
                </label>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="relative overflow-hidden rounded-[2rem] border border-indigo-500/30 bg-white/90 p-6 shadow-xl shadow-indigo-500/5 backdrop-blur-xl sm:p-8 dark:border-indigo-400/30 dark:bg-zinc-900/75">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400">
                        <FileText className="h-7 w-7" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                            Selected Resume
                          </span>
                          {!isParsing && extractedText && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="h-3 w-3" />
                              Ready
                            </span>
                          )}
                        </div>
                        <h3 className="truncate text-lg font-bold text-zinc-950 sm:text-xl dark:text-white">
                          {isParsing ? (
                            <span className="inline-flex items-center gap-2 text-sm text-zinc-500">
                              <Spinner className="h-4 w-4" /> Extracting text...
                            </span>
                          ) : (
                            finalTitle
                          )}
                        </h3>
                        {!isParsing && extractedText && (
                          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            {extractedText.length.toLocaleString()} characters
                            extracted
                          </p>
                        )}
                      </div>
                    </div>

                    <Button
                      onClick={handleRemoveFile}
                      variant="outline"
                      size="icon"
                      aria-label="Remove selected file"
                      className="h-10 w-10 shrink-0 cursor-pointer rounded-xl border-zinc-200 text-zinc-500 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-500 dark:border-white/10 dark:text-zinc-400"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  {!isParsing && extractedText && (
                    <div className="mt-6 rounded-2xl border border-zinc-200/70 bg-zinc-50/90 p-4 dark:border-white/10 dark:bg-zinc-950/60">
                      <p className="mb-1.5 font-mono text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                        Extracted Text Preview
                      </p>
                      <p className="line-clamp-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {extractedText}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Configuration & Run */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-[2rem] border border-zinc-200/80 bg-white/90 p-6 shadow-xl shadow-zinc-950/5 backdrop-blur-xl sm:p-7 dark:border-white/10 dark:bg-zinc-900/70">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
                    Step 02 · Configure Audit
                  </p>
                  <h2 className="mt-1 text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                    AI Engine &amp; Job Target
                  </h2>
                </div>
                <Sparkles className="h-4 w-4 text-indigo-500" />
              </div>

              {/* Visual AI Engine Toggle */}
              <div className="space-y-2.5">
                <label className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Select AI Engine
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedModel("groq")}
                    className={cn(
                      "flex cursor-pointer flex-col items-start gap-1.5 rounded-2xl border p-3.5 text-left transition-all",
                      selectedModel === "groq"
                        ? "border-indigo-500 bg-indigo-500/8 shadow-xs dark:border-indigo-400 dark:bg-indigo-500/15"
                        : "border-zinc-200/80 bg-zinc-50/70 hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-950/50 dark:hover:border-white/20",
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Zap
                        className={cn(
                          "h-4 w-4",
                          selectedModel === "groq"
                            ? "text-indigo-600 dark:text-indigo-400"
                            : "text-zinc-400",
                        )}
                      />
                      <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-indigo-600 uppercase dark:text-indigo-300">
                        Fast
                      </span>
                    </div>
                    <p className="text-sm font-bold text-zinc-950 dark:text-white">
                      Groq LPU
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Instant speed scan
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedModel("gemini")}
                    className={cn(
                      "flex cursor-pointer flex-col items-start gap-1.5 rounded-2xl border p-3.5 text-left transition-all",
                      selectedModel === "gemini"
                        ? "border-cyan-500 bg-cyan-500/8 shadow-xs dark:border-cyan-400 dark:bg-cyan-500/15"
                        : "border-zinc-200/80 bg-zinc-50/70 hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-950/50 dark:hover:border-white/20",
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Sparkles
                        className={cn(
                          "h-4 w-4",
                          selectedModel === "gemini"
                            ? "text-cyan-600 dark:text-cyan-400"
                            : "text-zinc-400",
                        )}
                      />
                      <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-cyan-700 uppercase dark:text-cyan-300">
                        Deep
                      </span>
                    </div>
                    <p className="text-sm font-bold text-zinc-950 dark:text-white">
                      Gemini
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Deep role analysis
                    </p>
                  </button>
                </div>
              </div>

              {/* Job Description */}
              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                    Job Description (Optional)
                  </label>
                  <span className="font-mono text-[10px] text-zinc-400">
                    {jobDescription.length} chars
                  </span>
                </div>
                <textarea
                  placeholder="Paste the target job description here to match keywords, required skills, and role alignment..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  className="h-52 w-full resize-none rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 text-sm leading-relaxed text-zinc-900 transition-all outline-none placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-zinc-950/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
                />
              </div>

              <Button
                onClick={handleExecuteAnalysis}
                disabled={!file || isParsing}
                className="mt-6 h-13 w-full cursor-pointer rounded-2xl bg-linear-to-r from-indigo-600 to-blue-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:from-indigo-500 hover:to-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Execute AI Analysis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-zinc-200/70 bg-white/60 px-4 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/40">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Encrypted processing. Only your saved reports are stored under
                your account.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFUploadSleek;
