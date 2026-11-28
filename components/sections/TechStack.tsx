"use client";

import { useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { TECH_STACK } from "@/data/techStack";
import { TechIcon } from "./TechIcon";
import { TechItem } from "@/lib/types";

export function TechStack() {
  const [activeTech, setActiveTech] = useState<TechItem>(TECH_STACK[0]);

  const rowA = TECH_STACK.slice(0, 8);
  const rowB = TECH_STACK.slice(8);

  return (
    <section
      id="tech"
      className="relative py-24 md:py-32 bg-elevated border-y border-cream/10 overflow-hidden"
    >
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            tag="Engineering stack"
            title="Tools tuned for"
            highlight="speed."
            description="Hover or select any technology below to inspect how we use it in production."
            className="mb-0"
          />

          {/* Interactive Inspector Pill (Hytz-style live readout) */}
          <div className="rounded-card bg-background border border-cream/12 px-5 py-4 md:max-w-sm w-full transition-all duration-300">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <TechIcon name={activeTech.name} className="w-5 h-5" />
                <span className="font-bold text-sm text-cream">
                  {activeTech.name}
                </span>
              </div>
              <span className="rounded-pill bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                {activeTech.category}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              {activeTech.description}
            </p>
          </div>
        </div>
      </div>

      {/* Dual-Track Animated Marquee */}
      <div className="space-y-4 select-none">
        {/* Track 1 */}
        <div className="marquee-wrapper overflow-hidden">
          <div className="marquee-track animate-marquee gap-4 px-2">
            {[...rowA, ...rowA].map((tech, idx) => (
              <button
                key={`rowA-${tech.name}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveTech(tech)}
                onFocus={() => setActiveTech(tech)}
                onClick={() => setActiveTech(tech)}
                data-cursor="STACK"
                className={`flex items-center gap-3.5 rounded-card px-5 py-4 border transition-all duration-300 ease-expo text-left ${
                  activeTech.name === tech.name
                    ? "bg-surface border-accent/70 -translate-y-0.5 shadow-lg"
                    : "bg-background/90 border-cream/12 hover:border-cream/30 hover:bg-surface/80"
                }`}
              >
                <TechIcon name={tech.name} className="w-7 h-7 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-cream whitespace-nowrap">
                    {tech.name}
                  </div>
                  <div className="font-mono text-[10px] text-muted whitespace-nowrap">
                    {tech.category}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Track 2 (Reverse) */}
        <div className="marquee-wrapper overflow-hidden">
          <div className="marquee-track animate-marquee-reverse gap-4 px-2">
            {[...rowB, ...rowB].map((tech, idx) => (
              <button
                key={`rowB-${tech.name}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveTech(tech)}
                onFocus={() => setActiveTech(tech)}
                onClick={() => setActiveTech(tech)}
                data-cursor="STACK"
                className={`flex items-center gap-3.5 rounded-card px-5 py-4 border transition-all duration-300 ease-expo text-left ${
                  activeTech.name === tech.name
                    ? "bg-surface border-accent/70 -translate-y-0.5 shadow-lg"
                    : "bg-background/90 border-cream/12 hover:border-cream/30 hover:bg-surface/80"
                }`}
              >
                <TechIcon name={tech.name} className="w-7 h-7 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-cream whitespace-nowrap">
                    {tech.name}
                  </div>
                  <div className="font-mono text-[10px] text-muted whitespace-nowrap">
                    {tech.category}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
