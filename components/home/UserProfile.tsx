"use client";

import { useId, useRef, useState } from "react";

import Image from "next/image";

import { LogOut, ShieldAlert, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useAuth } from "@/hooks/useAuth";
import { supabaseClient } from "@/lib/supabaseClient";

export default function UserProfile() {
  const { user } = useAuth();
  const [imgError, setImgError] = useState(false);
  const titleId = useId();
  const popupRef = useRef<HTMLDivElement>(null);

  const avatarUrl =
    user?.user_metadata?.avatar_url || user?.user_metadata?.picture;

  const isSocialLogin = user?.app_metadata?.provider !== "email";
  const isVerified = user?.email_confirmed_at && isSocialLogin;

  const handleSignout = async () => {
    const { error } = await supabaseClient.auth.signOut();
    if (!error) {
      const toastId = toast.success("Signed out successfully", {
        action: {
          label: "Cancel",
          onClick: () => toast.dismiss(toastId),
        },
      });
    } else {
      const toastId = toast.error("Logout failed. Please try again.", {
        action: {
          label: "Cancel",
          onClick: () => toast.dismiss(toastId),
        },
      });
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          key={user?.id}
          className="focus-visible:ring-offset-background relative flex size-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-zinc-200/80 bg-indigo-50 shadow-sm transition-colors outline-none hover:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-indigo-500/15 dark:hover:border-indigo-400"
        >
          {avatarUrl && !imgError ? (
            <Image
              src={avatarUrl}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
              priority
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
              {user?.email?.[0]?.toUpperCase() || "U"}
            </span>
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent
        ref={popupRef}
        aria-labelledby={titleId}
        tabIndex={-1}
        align="end"
        sideOffset={10}
        collisionPadding={12}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          popupRef.current?.focus({ preventScroll: true });
        }}
        className="w-80 max-w-(--radix-popover-content-available-width) overflow-hidden rounded-2xl border-zinc-200/80 bg-white/95 p-0 shadow-xl shadow-zinc-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/95 dark:shadow-black/30"
      >
        <div className="space-y-2.5 border-b border-zinc-200/80 bg-linear-to-br from-indigo-50 via-white/20 to-cyan-50/50 px-4 py-4 dark:border-white/10 dark:from-indigo-500/15 dark:via-transparent dark:to-cyan-500/5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              id={titleId}
              className="text-sm font-extrabold tracking-tight text-zinc-950 dark:text-white"
            >
              Your account
            </p>
            {isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <ShieldCheck aria-hidden="true" className="size-3.5" />
                Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <ShieldAlert aria-hidden="true" className="size-3.5" />
                Unverified
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed font-medium wrap-anywhere text-zinc-700 dark:text-zinc-200">
            {user?.email}
          </p>
        </div>

        <div className="p-2">
          <button
            type="button"
            onClick={handleSignout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm font-semibold text-zinc-800 transition-colors outline-none hover:bg-red-50 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset dark:text-zinc-200 dark:hover:bg-red-500/10 dark:hover:text-red-300"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-red-500/10 text-red-700 dark:text-red-300">
              <LogOut aria-hidden="true" className="size-4" />
            </span>
            Sign out
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
