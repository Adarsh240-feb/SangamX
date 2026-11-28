import { SectionHeading } from "../ui/SectionHeading";
import { ProcessStep } from "./ProcessStep";
import { PROCESS_STEPS } from "@/data/process";
import { Reveal } from "../ui/Reveal";

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32 bg-background">
      <div className="container-editorial">
        <SectionHeading
          tag="Methodology"
          title="How we"
          highlight="ship."
          description="Four transparent phases from first scope call to production release."
        />

        {/* Hytz-Inspired Ascending Staircase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-end">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} direction="up" delay={0.06 * idx}>
              <ProcessStep step={step} index={idx} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
