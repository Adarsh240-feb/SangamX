import { Hero } from "@/components/hero/Hero";
import { SelectedWork } from "@/components/work/SelectedWork";
import { StatementSection } from "@/components/sections/StatementSection";
import { Services } from "@/components/services/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Process } from "@/components/process/Process";
import { AboutSection } from "@/components/sections/AboutSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <StatementSection />
      <Services />
      <TechStack />
      <Process />
      <AboutSection />
      <Testimonials />
      <CTA />
    </>
  );
}
