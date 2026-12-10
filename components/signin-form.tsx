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
};

export function SigninForm({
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
  const getAuthErrorMessage = (error: AuthError) => {
    const message = error.message?.toLowerCase() || "";

    if (message.includes("invalid login credentials"))
      return "Invalid email or password";

    if (message.includes("email not confirmed"))
      return "Please verify your email first";

    if (message.includes("too many requests"))
      return "Too many attempts. Try again later";

    if (error.status === 429) return "Too many attempts. Try again later";

    return "Login failed. Please try again.";
  };

  const onSubmit: SubmitHandler<Inputs> = async (formData) => {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    });

    if (error) {
      showFetchError(getAuthErrorMessage(error));
      return;
    }

    showFetchSuccess("Logged in successfully.");

    router.replace("/");
  };

  const onError: SubmitErrorHandler<Inputs> = (errors) => {
    showFetchError(
      errors?.email?.message || errors?.password?.message || "Validation error",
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
      mode="signin"
      onGoogleClick={handleGoogleSignIn}
    >
      <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-4">
        <AuthField
          id="email"
          label="Email address"
          type="email"
          autoComplete="username"
          placeholder="you@example.com"
          aria-invalid={errors.email ? true : undefined}
          {...register("email", { required: "Email is required" })}
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          aria-invalid={errors.password ? true : undefined}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
        />
        <AuthSubmit isSubmitting={isSubmitting} pendingLabel="Signing in…">
          Sign in
        </AuthSubmit>
      </form>
    </AuthForm>
  );
}
