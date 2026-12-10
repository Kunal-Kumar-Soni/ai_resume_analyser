import { Metadata } from "next";

import { SigninForm } from "@/components/signin-form";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function SigninPage() {
  return <SigninForm />;
}
