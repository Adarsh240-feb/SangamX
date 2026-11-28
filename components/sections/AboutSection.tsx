import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-elevated border-y border-cream/10"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              tag={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.title}
              highlight={ABOUT_CONTENT.highlight}
              className="mb-6"
            />

            <Reveal direction="up" delay={0.1}>
              <div className="space-y-4 text-base md:text-lg text-muted leading-relaxed">
                {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </Reveal>

            {/* Hytz-Style Pill Tags */}
            <Reveal direction="up" delay={0.16}>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {ABOUT_CONTENT.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`rounded-pill px-4 py-1.5 text-xs font-bold tracking-tight ${
                      idx === 1
                        ? "bg-cream text-background"
                        : "bg-accent text-[#120c07]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Direct Editorial Text Links */}
            <Reveal direction="up" delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-hover transition-colors"
                >
                  <span>Start a conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/feedback"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-cream/85 hover:text-cream transition-colors"
                >
                  <span>Read client feedback</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Collective Values Deck (2x2 Warm Tactile Cards) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => (
              <Reveal key={pillar.number} direction="up" delay={0.06 * idx}>
                <div
                  className={`group flex h-full flex-col justify-between rounded-card p-6 border transition-all duration-350 ease-expo hover:-translate-y-1 ${
                    idx === 1
                      ? "bg-cream text-background border-cream"
                      : "bg-background text-cream border-cream/12 hover:border-accent/60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-mono text-xs font-bold ${
                        idx === 1 ? "text-accent" : "text-accent"
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        idx === 1 ? "bg-background/30" : "bg-accent/60"
                      }`}
                    />
                  </div>

                  <div>
                    <h3
                      className={`text-lg font-extrabold tracking-tight ${
                        idx === 1 ? "text-background" : "text-cream"
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        idx === 1 ? "text-background/75" : "text-muted"
                      }`}
                    >
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
