import { SectionHeading } from "../ui/SectionHeading";
import { ProjectGrid } from "./ProjectGrid";
import { PROJECTS } from "@/data/projects";
import { PillButton } from "../ui/PillButton";

export function SelectedWork() {
  return (
    <section
      id="work"
      className="relative py-24 md:py-32 bg-elevated border-y border-cream/10"
    >
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            tag="Selected work"
            title="Work that leaves"
            highlight="a mark."
            description="Web platforms, SaaS products, and mobile apps engineered for speed and clarity. Sample entries are centralized in data/projects.ts."
            className="mb-0"
          />
          <div className="shrink-0">
            <PillButton
              href="/contact"
              label="Build yours next"
              variant="outline"
              size="md"
              dataCursor="INQUIRE"
            />
          </div>
        </div>

        <ProjectGrid projects={PROJECTS} />
      </div>
    </section>
  );
}
