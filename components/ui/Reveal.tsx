"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  scale?: boolean;
  className?: string;
}

export function Reveal({
  children,
  width = "100%",
  delay = 0.03,
  duration = 0.55,
  direction = "up",
  scale = false,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      // Reveal if in viewport OR already scrolled past above the fold
      if (rect.top <= window.innerHeight * 1.05) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "80px 0px 80px 0px", threshold: 0.01 }
    );

    observer.observe(el);

    const onScroll = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const getHiddenTransform = () => {
    const s = scale ? " scale(0.97)" : "";
    switch (direction) {
      case "up":
        return `translate3d(0, 20px, 0)${s}`;
      case "down":
        return `translate3d(0, -20px, 0)${s}`;
      case "left":
        return `translate3d(20px, 0, 0)${s}`;
      case "right":
        return `translate3d(-20px, 0, 0)${s}`;
      case "none":
        return `translate3d(0, 0, 0)${s}`;
    }
  };

  return (
    <div
      ref={ref}
      style={{
        width,
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : getHiddenTransform(),
        transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
