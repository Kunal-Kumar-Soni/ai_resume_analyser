"use client";

import type { ComponentProps, ReactNode } from "react";
import { FcGoogle } from "react-icons/fc";

import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type AuthFormProps = ComponentProps<"div"> & {
  mode: "signin" | "signup";
  onGoogleClick: () => void;
};

export function AuthForm({
  mode,
  onGoogleClick,
  className,
  children,
  ...props
}: AuthFormProps) {
  const isSignup = mode === "signup";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white/90 p-5 shadow-xl shadow-zinc-950/5 backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-zinc-900/80 dark:shadow-black/25",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-indigo-500/55 to-transparent"
      />

      <header className="mb-6 space-y-2">
        <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {isSignup
            ? "Get started with AI-powered resume feedback."
            : "Sign in to access your resume workspace."}
        </p>
      </header>

      <Button
        type="button"
        variant="outline"
        onClick={onGoogleClick}
        className="h-12 w-full cursor-pointer gap-3 rounded-xl border-zinc-200/80 bg-white font-semibold text-zinc-800 hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-zinc-950 focus-visible:ring-indigo-500/40 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10"
      >
        <FcGoogle aria-hidden="true" className="size-5" />
        Continue with Google
      </Button>

      <div className="my-5 flex items-center gap-3 font-mono text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-zinc-200 dark:bg-white/10"
        />
        Or use email
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-zinc-200 dark:bg-white/10"
        />
      </div>

      {children}

      <p className="mt-6 border-t border-zinc-200/80 pt-5 text-center text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-400">
        {isSignup ? "Already have an account?" : "New to Resume.AI?"}{" "}
        <Link
          href={isSignup ? "/signin" : "/signup"}
          className="rounded font-bold text-indigo-700 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300"
        >
          {isSignup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}

type AuthFieldProps = ComponentProps<typeof Input> & {
  id: string;
  label: string;
};

export function AuthField({ id, label, className, ...props }: AuthFieldProps) {
  return (
    <div className="space-y-2">
      <FieldLabel
        htmlFor={id}
        className="font-mono text-[11px] font-bold tracking-wider text-zinc-600 uppercase dark:text-zinc-400"
      >
        {label}
      </FieldLabel>
      <Input
        id={id}
        className={cn(
          "h-12 rounded-xl border-zinc-200/80 bg-zinc-50/80 px-3.5 font-medium text-zinc-950 shadow-none transition-all placeholder:text-zinc-500 focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus-visible:border-indigo-400",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function AuthSubmit({
  isSubmitting,
  pendingLabel,
  children,
}: {
  isSubmitting: boolean;
  pendingLabel: string;
  children: ReactNode;
}) {
  return (
    <Button
      type="submit"
      disabled={isSubmitting}
      className="h-12 w-full cursor-pointer rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 font-bold text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-700 hover:to-blue-700 focus-visible:ring-indigo-500/50 active:scale-[0.99] motion-reduce:active:scale-100"
    >
      {isSubmitting ? (
        <>
          <Spinner aria-hidden="true" />
          {pendingLabel}
        </>
      ) : (
        <>
          {children}
          <ArrowRight aria-hidden="true" className="size-4" />
        </>
      )}
    </Button>
  );
}
