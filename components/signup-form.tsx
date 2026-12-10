"use client";

import { useEffect } from "react";
import {
  type SubmitErrorHandler,
  type SubmitHandler,
  useForm,
} from "react-hook-form";

import { useRouter } from "next/navigation";

import type { AuthError } from "@supabase/supabase-js";
import { toast } from "sonner";

import { AuthField, AuthForm, AuthSubmit } from "@/components/auth-form";
import PageLoader from "@/components/ui/custom-animated-loader";
import { useAuth } from "@/hooks/useAuth";
import { supabaseClient } from "@/lib/supabaseClient";

type Inputs = {
  email: string;
  password: string;
  confirmPassword: string;
};

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  const { user, isLoading } = useAuth();
  const router = useRouter();

  // Error Toast Function
  const showFetchError = (text: string) =>
    toast.error(text, {
      action: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });
  // Success Toast Function
  const showFetchSuccess = (text: string) =>
    toast.success(text, {
      action: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });

  //get error message from supabase auth error
  const getSignupErrorMessage = (error: AuthError) => {
    const msg = error?.message?.toLowerCase() || "";

    if (msg.includes("already registered")) return "Email already registered";

    if (msg.includes("password")) return "Password is too weak";

    return "Unable to create account. Try again";
  };

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    if (formData?.password !== formData?.confirmPassword) {
      showFetchError("Passwords do not match");
      return;
    }

    const { error } = await supabaseClient.auth.signUp({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      showFetchError(getSignupErrorMessage(error));
      return;
    }

    showFetchSuccess("Account created successfully.");
    router.replace("/");
  };

  const onError: SubmitErrorHandler<Inputs> = (errors) => {
    showFetchError(
      errors?.email?.message ||
        errors?.password?.message ||
        errors?.confirmPassword?.message ||
        "Please fix the highlighted fields.",
    );
  };

  const handleGoogleSignIn = async () => {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}`,
        queryParams: {
          prompt: "select_account",
        },
      },
    });

    if (error) {
      showFetchError("Google login failed");
      return;
    }
  };

  useEffect(() => {
    if (user && !isLoading) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  if (isLoading || user) {
    return <PageLoader />;
  }

  return (
    <AuthForm
      {...props}
      className={className}
      mode="signup"
      onGoogleClick={handleGoogleSignIn}
    >
      <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-4">
        <AuthField
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          {...register("email", { required: "Email is required" })}
        />
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            <AuthField
              id="password"
              label="Password"
              type="password"
              autoComplete="new-password"
              aria-describedby="password-hint"
              aria-invalid={errors.password ? true : undefined}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />
            <AuthField
              id="confirm-password"
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              aria-invalid={errors.confirmPassword ? true : undefined}
              {...register("confirmPassword", {
                required: "Confirm your password",
                minLength: {
                  value: 8,
                  message: "Confirm Password must be at least 8 characters",
                },
              })}
            />
          </div>
          <p
            id="password-hint"
            className="mt-2 text-xs text-zinc-600 dark:text-zinc-400"
          >
            Use at least 8 characters.
          </p>
        </div>
        <AuthSubmit
          isSubmitting={isSubmitting}
          pendingLabel="Creating account…"
        >
          Create account
        </AuthSubmit>
      </form>
    </AuthForm>
  );
}
