"use client";

import { use, useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import {
  AnalysisReport,
  type ReportState,
} from "@/components/fileshare/analysis-report";
import PageLoader from "@/components/ui/custom-animated-loader";
import { useAuth } from "@/hooks/useAuth";
import { supabaseClient } from "@/lib/supabaseClient";

function ReportLoader({ slug }: { slug: string }) {
  const [state, setState] = useState<ReportState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadReport() {
      try {
        const { data, error } = await supabaseClient
          .from("resumeai")
          .select("title, model_selection, result")
          .eq("fetchid", slug)
          .abortSignal(controller.signal)
          .maybeSingle();

        if (controller.signal.aborted) return;

        if (error) {
          setState({ status: "error" });
        } else if (!data) {
          setState({ status: "not-found" });
        } else {
          setState({ status: "ready", report: data });
        }
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }

    void loadReport();
    return () => controller.abort();
  }, [slug, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((previous) => previous + 1);
  }

  return <AnalysisReport state={state} onRetry={retry} />;
}

export default function AnalysisResult({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.replace("/fileshare");
  }, [isLoading, router, user]);

  if (isLoading || !user) return <PageLoader />;

  return <ReportLoader key={`${user.id}:${slug}`} slug={slug} />;
}
