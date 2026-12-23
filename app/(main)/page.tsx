import CTA from "@/components/home/CTA";
import FeaturesBento from "@/components/home/FeaturesBento";
import Hero from "@/components/home/Hero";
import Security from "@/components/home/Security";
import Testimonials from "@/components/home/Testimonials";
import Works from "@/components/home/Works";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturesBento />
      <Works />
      <Security />
      <Testimonials />
      <CTA />
    </main>
  );
}
