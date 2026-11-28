import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "../ui/Reveal";
import { PillButton } from "../ui/PillButton";
import { MagneticButton } from "../ui/MagneticButton";

export function CTA() {
  return (
    <section className="relative py-24 md:py-32 bg-elevated border-t border-cream/10 overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal direction="up" delay={0.02}>
              <div className="eyebrow-label mb-3">Start a project</div>
            </Reveal>
            <Reveal direction="up" delay={0.07}>
              <h2 className="section-headline text-cream max-w-2xl">
                Ready to build something{" "}
                <span className="text-accent">unforgettable?</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5">
            <Reveal direction="up" delay={0.12} width="fit-content">
              <MagneticButton dataCursor="TALK">
                <PillButton
                  href="/contact"
                  label="Start a conversation"
                  variant="accent"
                  icon="up-right"
                  size="lg"
                />
              </MagneticButton>
            </Reveal>

            <Reveal direction="up" delay={0.16} width="fit-content">
              <a
                href={`mailto:${SITE_CONFIG.emails[0]}`}
                className="inline-flex items-center rounded-pill bg-surface border border-cream/15 px-5 py-2.5 text-sm font-semibold text-cream/90 hover:border-accent/60 hover:text-cream transition-colors"
              >
                {SITE_CONFIG.emails[0]}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
