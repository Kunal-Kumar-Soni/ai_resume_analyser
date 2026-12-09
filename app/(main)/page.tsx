"use client";

import CTA from "@/components/home/CTA";
import FeaturesBento from "@/components/home/FeaturesBento";
import Hero from "@/components/home/Hero";
import Security from "@/components/home/Security";
import Testimonials from "@/components/home/Testimonials";
import Works from "@/components/home/Works";
import PageLoader from "@/components/ui/custom-animated-loader";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { isLoading } = useAuth();

  if (isLoading) return <PageLoader />;

  return (
    <main className="animate-in fade-in duration-700">
      <Hero />
      <FeaturesBento />
      <Works />
      <Security />
      <Testimonials />
      <CTA />
    </main>
  );
}
