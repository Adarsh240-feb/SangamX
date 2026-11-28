"use client";

import { useEffect, useRef, useCallback } from "react";

export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isHovered = useRef(false);
  const cursorText = useRef("");
  const rafId = useRef<number>(0);
  const isVisible = useRef(false);

  const animate = useCallback(() => {
    dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.28;
    dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.28;
    ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.14;
    ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.14;

    const hovered = isHovered.current;
    const hasLabel = hovered && cursorText.current.length > 0;

    if (pillRef.current) {
      const size = hasLabel ? 68 : hovered ? 20 : 10;
      const offset = size / 2;
      pillRef.current.style.transform = `translate3d(${dotPos.current.x - offset}px, ${dotPos.current.y - offset}px, 0)`;
      pillRef.current.style.width = `${size}px`;
      pillRef.current.style.height = `${size}px`;
      pillRef.current.style.opacity = isVisible.current ? "1" : "0";
      pillRef.current.style.backgroundColor = hasLabel ? "#e07a2f" : "#fdf6dc";
    }

    if (ringRef.current) {
      const ringOpacity = isVisible.current ? (hasLabel ? 0 : 0.45) : 0;
      const ringScale = hovered ? 1.35 : 1;
      ringRef.current.style.transform = `translate3d(${ringPos.current.x - 18}px, ${ringPos.current.y - 18}px, 0) scale(${ringScale})`;
      ringRef.current.style.opacity = `${ringOpacity}`;
    }

    if (textRef.current) {
      textRef.current.style.opacity = hasLabel ? "1" : "0";
      if (hasLabel) {
        textRef.current.textContent = cursorText.current;
      }
    }

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || window.innerWidth < 1024 || prefersReducedMotion) {
      if (pillRef.current) pillRef.current.style.display = "none";
      if (ringRef.current) ringRef.current.style.display = "none";
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible.current) isVisible.current = true;

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        isHovered.current = true;
        cursorText.current = cursorTarget.getAttribute("data-cursor") || "";
      } else {
        isHovered.current = false;
        cursorText.current = "";
      }
    };

    const onMouseLeave = () => {
      isVisible.current = false;
    };

    const onMouseEnter = () => {
      isVisible.current = true;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.body.addEventListener("mouseleave", onMouseLeave);
    document.body.addEventListener("mouseenter", onMouseEnter);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.body.removeEventListener("mouseleave", onMouseLeave);
      document.body.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(rafId.current);
    };
  }, [animate]);

  return (
    <>
      <div
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center rounded-full shadow-lg"
        style={{
          width: 10,
          height: 10,
          opacity: 0,
          willChange: "transform",
          transition:
            "width 0.28s cubic-bezier(0.16,1,0.3,1), height 0.28s cubic-bezier(0.16,1,0.3,1), background-color 0.25s ease",
        }}
      >
        <span
          ref={textRef}
          className="font-sans text-[10px] font-extrabold tracking-wider text-[#120c07] uppercase"
          style={{ opacity: 0, transition: "opacity 0.15s ease" }}
        />
      </div>

      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 rounded-full border border-[#fdf6dc]/30"
        style={{
          width: 36,
          height: 36,
          opacity: 0,
          willChange: "transform",
          transition: "opacity 0.2s ease, transform 0.22s cubic-bezier(0.16,1,0.3,1)",
        }}
      />
    </>
  );
}
