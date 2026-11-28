"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Service } from "@/lib/types";

interface ServiceItemProps {
  service: Service;
  defaultOpen?: boolean;
}

export function ServiceItem({ service, defaultOpen = false }: ServiceItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      className="group relative border-b border-cream/12 transition-colors duration-300"
    >
      {/* Subtle Warm Accent Wash on Active */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/[0.08] via-elevated/60 to-transparent transition-opacity duration-350 ease-expo ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        data-cursor="VIEW"
        className="relative z-10 w-full text-left py-7 md:py-9 px-2 sm:px-4 focus-visible:outline-accent"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
            <span className="condensed-display text-3xl md:text-4xl text-accent/80 group-hover:text-accent transition-colors">
              {service.number}
            </span>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              {/* Hytz-signature Light 300 Display Service Heading */}
              <h3 className="text-2xl sm:text-3xl md:text-[34px] font-light tracking-[-0.03em] text-cream group-hover:text-accent transition-colors duration-250">
                {service.title}
              </h3>

              {/* Tilted / Outlined Punchline Pill (Hytz spath pill) */}
              <span className="inline-flex w-fit items-center rounded-pill border border-accent/40 bg-elevated/80 px-3.5 py-1 text-xs font-medium text-cream/85 transition-transform duration-300 ease-expo group-hover:-rotate-1">
                {service.punchline}
              </span>
            </div>
          </div>

          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-spring ${
              isOpen
                ? "bg-accent text-background border-accent rotate-45"
                : "bg-surface text-cream border-cream/15 group-hover:border-accent/60"
            }`}
          >
            <Plus className="h-5 w-5" />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden relative z-10"
          >
            <div className="pb-8 pt-2 px-2 sm:px-4 md:pl-[72px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
              <div className="md:col-span-6 space-y-4">
                <p className="text-base text-cream/85 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-pill bg-surface border border-cream/12 px-3 py-1 font-mono text-[11px] font-medium text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-elevated/80 border border-cream/10 p-5">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent mb-2.5">
                    What we ship
                  </div>
                  <ul className="space-y-2 text-xs text-cream/80">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted mb-2.5">
                    Deliverables
                  </div>
                  <ul className="space-y-2 text-xs text-muted">
                    {service.deliverables.map((del) => (
                      <li key={del} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/80 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
