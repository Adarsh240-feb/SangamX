"use client";

import { useState, useRef } from "react";

interface HoverWatermarkTextProps {
  customImageSrc?: string;
}

export function HoverWatermarkText({ customImageSrc }: HoverWatermarkTextProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const imageSrc = customImageSrc || "/sangam.jpg";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="SANGAMX"
      className="relative inline-block w-full py-6 cursor-pointer select-none overflow-hidden"
    >
      {/* Base Warm Cream Ghost Wordmark */}
      <span className="condensed-display text-[15vw] md:text-[13vw] leading-[0.88] tracking-tight text-cream/[0.06] block">
        SANGAMX
      </span>

      {/* Spotlight Reveal Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center py-6 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          WebkitMaskImage: `radial-gradient(circle 150px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 55%, rgba(0,0,0,0) 100%)`,
          maskImage: `radial-gradient(circle 150px at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.75) 55%, rgba(0,0,0,0) 100%)`,
        }}
      >
        <span
          className="condensed-display text-[15vw] md:text-[13vw] leading-[0.88] tracking-tight text-transparent bg-clip-text"
          style={{
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            backgroundImage: `linear-gradient(135deg, rgba(224,122,47,0.75), rgba(253,246,220,0.65)), url(${imageSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          SANGAMX
        </span>
      </div>
    </div>
  );
}
