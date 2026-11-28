"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HERO_COPY } from "@/data/site";
import { HeroBackground } from "./HeroBackground";
import { PillButton } from "../ui/PillButton";
import { MagneticButton } from "../ui/MagneticButton";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[calc(100svh-68px)] md:min-h-[calc(100svh-80px)] flex flex-col justify-center overflow-hidden bg-background pt-8 pb-20 md:py-16">
      <HeroBackground />

      <div className="container-editorial relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-pill bg-elevated/90 border border-cream/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-muted uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{HERO_COPY.eyebrow}</span>
        </motion.div>

        {/* Hero Headline (Matches SangamX message + Hytz bold condensed rhythm) */}
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="hero-headline max-w-4xl text-cream"
        >
          {HERO_COPY.line1}{" "}
          <span className="text-accent">{HERO_COPY.highlightWord}</span>{" "}
          <span className="block sm:inline">{HERO_COPY.line2}</span>
        </motion.h1>

        {/* Punchy Subcopy */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-base sm:text-lg text-muted leading-relaxed font-normal"
        >
          {HERO_COPY.subtitle}
        </motion.p>

        {/* Dual Hytz-Style Pill CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticButton dataCursor="WORK">
            <PillButton
              href={HERO_COPY.primaryCta.href}
              label={HERO_COPY.primaryCta.label}
              variant="cream"
              icon="arrow"
              size="lg"
            />
          </MagneticButton>

          <MagneticButton dataCursor="SERVICES">
            <PillButton
              href={HERO_COPY.secondaryCta.href}
              label={HERO_COPY.secondaryCta.label}
              variant="outline"
              icon="up-right"
              size="lg"
            />
          </MagneticButton>
        </motion.div>

        {/* Mobile Compact Capability Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 md:hidden">
          {HERO_COPY.orbitalNodes.map((node) => (
            <span
              key={node}
              className="rounded-pill bg-elevated border border-cream/10 px-3 py-1 text-xs font-medium text-muted"
            >
              {node}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Cue (Hytz-style vertical hairline) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-semibold tracking-[0.22em] text-muted uppercase">
          Scroll
        </span>
        <span className="h-5 w-px bg-accent/80" />
      </div>
    </section>
  );
}
