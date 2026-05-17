import { Hero } from "@/components/landing/Hero";
import { FeatureCards } from "@/components/landing/FeatureCards";
import { CircularLoop } from "@/components/landing/CircularLoop";
import { CallToAction } from "@/components/landing/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureCards />
      <CircularLoop />
      <CallToAction />
    </>
  );
}
