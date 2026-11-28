import { ABOUT_CONTENT } from "@/data/site";
import { Reveal } from "../ui/Reveal";

export function StatementSection() {
  return (
    <section className="relative py-20 md:py-28 bg-background overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-cream/12">
          <div className="lg:col-span-7">
            <Reveal direction="up" delay={0.02}>
              <div className="eyebrow-label mb-3">The engineering standard</div>
            </Reveal>
            <Reveal direction="up" delay={0.07}>
              <h2 className="condensed-display text-5xl sm:text-6xl md:text-7xl text-cream">
                Built for speed.{" "}
                <span className="text-accent">Engineered to convert.</span>
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal direction="up" delay={0.12}>
              <p className="text-base text-muted leading-relaxed">
                Every interface, database query, and animation frame is tuned to load fast, feel tactile, and move real product metrics.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Hytz-Style Condensed Metrics Strip */}
        <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {ABOUT_CONTENT.metrics.map((metric, idx) => (
            <Reveal key={metric.label} direction="up" delay={0.05 * idx}>
              <div>
                <div className="condensed-display text-4xl sm:text-5xl md:text-6xl text-cream">
                  {metric.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-muted font-medium">
                  {metric.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
