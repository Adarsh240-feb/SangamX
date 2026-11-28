"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  scale?: boolean;
  className?: string;
}

/**
 * Progressive-enhancement scroll reveal:
 * Content renders visible in SSR/no-JS (zero trapped opacity:0 or CLS),
 * and smoothly animates in via Web Animations API when scrolled into view.
 */
export function Reveal({
  children,
  width = "100%",
  delay = 0.02,
  duration = 0.55,
  direction = "up",
  scale = false,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || typeof el.animate !== "function") return;

    const rect = el.getBoundingClientRect();
    // Already visible or passed above viewport: leave visible immediately
    if (rect.top <= window.innerHeight * 0.95) {
      animatedRef.current = true;
      return;
    }

    const getFromTransform = () => {
      const s = scale ? " scale(0.97)" : "";
      switch (direction) {
        case "up":
          return `translate3d(0, 18px, 0)${s}`;
        case "down":
          return `translate3d(0, -18px, 0)${s}`;
        case "left":
          return `translate3d(18px, 0, 0)${s}`;
        case "right":
          return `translate3d(-18px, 0, 0)${s}`;
        case "none":
          return `translate3d(0, 0, 0)${s}`;
      }
    };

    const playEnter = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      el.animate(
        [
          { opacity: 0.05, transform: getFromTransform() },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        {
          duration: Math.round(duration * 1000),
          delay: Math.round(delay * 1000),
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "both",
        }
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            playEnter();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "40px 0px 40px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, direction, duration, scale]);

  return (
    <div ref={ref} style={{ width }} className={className}>
      {children}
    </div>
  );
}
