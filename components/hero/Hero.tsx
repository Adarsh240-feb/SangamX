"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_COPY } from "@/data/site";
import { PillButton } from "../ui/PillButton";
import { MagneticButton } from "../ui/MagneticButton";

// Asymmetric Hytz-inspired coordinates inside safe viewport bounds (below 80px navbar, above SCROLL)
const DESKTOP_ANCHORS: [number, number][] = [
  [0.47, 0.21], // Top center (well below 80px navbar)
  [0.19, 0.29], // Upper left
  [0.77, 0.25], // Upper right
  [0.85, 0.65], // Lower right
  [0.52, 0.80], // Bottom center (well above SCROLL cue)
  [0.15, 0.69], // Lower left
];

const MOBILE_ANCHORS: [number, number][] = [
  [0.50, 0.18],
  [0.20, 0.26],
  [0.80, 0.26],
  [0.82, 0.74],
  [0.50, 0.81],
  [0.18, 0.74],
];

// Connection order creating the delicate polygon ring around the center stage
const LINK_ORDER = [1, 0, 2, 3, 4, 5, 1];

// Ambient star dust positions (% x, % y, radius, opacity)
const SKY_SPECKS: [number, number, number, number][] = [
  [8, 18, 1.5, 0.35],
  [16, 46, 1.2, 0.25],
  [24, 15, 1.8, 0.4],
  [33, 86, 1.4, 0.3],
  [41, 19, 1.1, 0.25],
  [62, 16, 1.6, 0.35],
  [73, 19, 1.2, 0.25],
  [82, 49, 1.5, 0.3],
  [91, 24, 1.3, 0.3],
  [90, 62, 1.6, 0.35],
  [76, 87, 1.3, 0.25],
  [11, 84, 1.5, 0.3],
  [28, 63, 1.1, 0.2],
  [71, 61, 1.1, 0.2],
];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (v: number, start: number, end: number) =>
  end === start ? (v >= end ? 1 : 0) : clamp((v - start) / (end - start));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const centerContentRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const svg = svgRef.current;
    const centerBox = centerContentRef.current;
    if (!section || !stage || !svg) return;

    const dotEls = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-dot]"));
    const labelEls = Array.from(svg.querySelectorAll<SVGGElement>("[data-label]"));
    const linksPath = svg.querySelector<SVGPathElement>("[data-links]");
    const ringCircle = svg.querySelector<SVGCircleElement>("[data-ring]");
    const wavePath = svg.querySelector<SVGPathElement>("[data-wave]");
    const waveBackPath = svg.querySelector<SVGPathElement>("[data-wave-back]");
    const blobCircle = svg.querySelector<SVGCircleElement>("[data-blob]");
    const blobBackCircle = svg.querySelector<SVGCircleElement>("[data-blob-back]");
    const markGroup = svg.querySelector<SVGGElement>("[data-mark]");
    const markText = svg.querySelector<SVGTextElement>("[data-mark-text]");
    const skyGroup = svg.querySelector<SVGGElement>("[data-sky]");

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    interface NodeState {
      a: number;
      b: number;
      c: number;
      d: number;
      speed: number;
      x: number;
      y: number;
      dx: number;
      dy: number;
      px: number;
      py: number;
    }

    const nodes: NodeState[] = HERO_COPY.orbitalNodes.map(() => {
      const rnd = () => Math.random() * Math.PI * 2;
      return {
        a: rnd(),
        b: rnd(),
        c: rnd(),
        d: rnd(),
        speed: 0.75 + Math.random() * 0.5,
        x: 0,
        y: 0,
        dx: 0,
        dy: 0,
        px: 0,
        py: 0,
      };
    });

    let layout = {
      w: 1440,
      h: 900,
      small: false,
      dotR: 7,
      smallR: 130,
      bigR: 250,
      ringStroke: 5,
      cx: 720,
      cy: 450,
      keep: [720, 450, 340, 175] as [number, number, number, number],
      safeTop: 112,
      safeBottom: 92,
      safeSide: 76,
      markDot: [860, 450] as [number, number],
      markDotR: 16,
    };

    const measure = () => {
      const w = stage.offsetWidth || window.innerWidth;
      const h = stage.offsetHeight || window.innerHeight;
      const small = w < 720;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const smallR = Math.min(w, h) * (small ? 0.22 : 0.16);
      const bigR = Math.min(w * 0.42, h * 0.36);
      const dotR = small ? 5 : 7;
      const ringStroke = small ? 4 : 6;

      let keep: [number, number, number, number] = [
        cx,
        cy,
        small ? w * 0.44 : Math.min(w * 0.34, 420),
        small ? h * 0.22 : h * 0.20,
      ];
      if (centerBox) {
        const sRect = stage.getBoundingClientRect();
        const cRect = centerBox.getBoundingClientRect();
        keep = [
          cRect.left - sRect.left + cRect.width * 0.5,
          cRect.top - sRect.top + cRect.height * 0.5,
          cRect.width * 0.55 + 28,
          cRect.height * 0.56 + 28,
        ];
      }

      const markFontSize = small
        ? Math.max(48, Math.min(72, w * 0.145))
        : Math.max(76, Math.min(138, w * 0.095));
      const markDotR = Math.max(8, markFontSize * 0.115);
      let markDot: [number, number] = [cx + markFontSize * 2.1, cy];

      if (markText) {
        markText.setAttribute("font-size", String(markFontSize));
        markText.setAttribute("x", String(cx - markDotR * 0.8));
        markText.setAttribute("y", String(cy + markFontSize * 0.32));
        const textLen =
          typeof markText.getComputedTextLength === "function"
            ? markText.getComputedTextLength()
            : markFontSize * 4.1;
        markDot = [
          cx - markDotR * 0.8 + textLen * 0.5 + markDotR * 1.45,
          cy + markFontSize * 0.21,
        ];
      }

      const anchors = small ? MOBILE_ANCHORS : DESKTOP_ANCHORS;
      nodes.forEach((n, idx) => {
        const [ax, ay] = anchors[idx % anchors.length];
        n.x = w * ax;
        n.y = h * ay;
      });

      layout = {
        w,
        h,
        small,
        dotR,
        smallR,
        bigR,
        ringStroke,
        cx,
        cy,
        keep,
        safeTop: small ? 96 : 112,
        safeBottom: small ? 84 : 96,
        safeSide: small ? 54 : 76,
        markDot,
        markDotR,
      };
    };

    let pointer: [number, number] | null = null;
    let progress = 0;
    let rafId = 0;
    const MERGE_START = 0.02;
    const MERGE_END = 0.24;

    const renderFrame = (p: number) => {
      const { dotR, smallR, bigR, ringStroke, cx, cy, markDot, markDotR } = layout;

      const gatherT = easeInOutCubic(range(p, MERGE_START, MERGE_END));
      const heroOpacity = 1 - range(p, 0.01, 0.16);
      const heroScale = lerp(1, 0.93, range(p, 0.01, 0.18));
      const heroLift = lerp(0, -20, range(p, 0.01, 0.18));

      if (centerBox) {
        centerBox.style.opacity = String(heroOpacity);
        centerBox.style.transform = `translate3d(0, ${heroLift}px, 0) scale(${heroScale})`;
        centerBox.style.pointerEvents = heroOpacity < 0.15 ? "none" : "auto";
      }

      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = String(1 - range(p, 0, 0.06));
      }

      const seq = range(p, MERGE_END, 1);
      const swellT = easeOutCubic(range(seq, 0.08, 0.36));
      const spinAngle = easeInOutCubic(range(seq, 0.02, 0.42)) * Math.PI * 3.0;
      const arcsT = easeOutCubic(range(seq, 0.08, 0.32));
      const ringR = lerp(smallR, bigR, swellT);
      const activeStroke = ringStroke * (1 + swellT * 0.7);

      const fillT = clamp(range(seq, 0.36, 0.64));
      const travelT = easeInOutCubic(range(seq, 0.66, 0.88));
      const markOpacity = easeOutCubic(range(seq, 0.74, 0.9));

      const livePositions: [number, number][] = [];
      const totalDots = HERO_COPY.orbitalNodes.length;
      const labelOpacity = 1 - range(p, 0.01, 0.15);

      dotEls.forEach((dot, idx) => {
        const node = nodes[idx];
        const angle = (idx / totalDots) * Math.PI * 2 - Math.PI / 2 + spinAngle;
        const floatX = node.x + node.dx;
        const floatY = node.y + node.dy;
        const ringX = cx + Math.cos(angle) * ringR;
        const ringY = cy + Math.sin(angle) * ringR;

        const x = lerp(floatX, ringX, gatherT);
        const y = lerp(floatY, ringY, gatherT);
        livePositions.push([x, y]);

        const r = lerp(dotR, activeStroke * 0.55, arcsT);
        dot.setAttribute("cx", x.toFixed(1));
        dot.setAttribute("cy", y.toFixed(1));
        dot.setAttribute("r", Math.max(0.5, r).toFixed(2));
        dot.style.opacity = arcsT >= 0.98 ? "0" : "1";

        const label = labelEls[idx];
        if (label) {
          // Place top dot label below dot (away from navbar) and bottom dot label above dot (away from SCROLL)
          const offsetY = idx === 4 ? -18 : 22;
          label.setAttribute(
            "transform",
            `translate(${x.toFixed(1)} ${(y + offsetY).toFixed(1)})`
          );
          label.style.opacity = String(labelOpacity);
        }
      });

      if (linksPath && livePositions.length === totalDots) {
        const pathD = LINK_ORDER.map(
          (nodeIdx, i) =>
            `${i === 0 ? "M" : "L"} ${livePositions[nodeIdx][0].toFixed(1)} ${livePositions[nodeIdx][1].toFixed(1)}`
        ).join(" ");
        linksPath.setAttribute("d", pathD);
        linksPath.style.opacity = String((1 - range(p, 0.02, 0.18)) * 0.45);
      }

      if (skyGroup) {
        skyGroup.style.opacity = String(1 - range(p, 0.03, 0.2));
      }

      if (ringCircle) {
        const circumference = Math.PI * 2 * ringR;
        ringCircle.setAttribute("cx", String(cx));
        ringCircle.setAttribute("cy", String(cy));
        ringCircle.setAttribute("r", ringR.toFixed(1));
        ringCircle.setAttribute("stroke-width", activeStroke.toFixed(2));
        ringCircle.style.opacity = arcsT > 0 && fillT < 1 ? "1" : "0";
        ringCircle.style.strokeDasharray = `${((arcsT * circumference) / totalDots).toFixed(1)} ${(((1 - arcsT) * circumference) / totalDots).toFixed(1)}`;
        ringCircle.setAttribute(
          "transform",
          `rotate(${((spinAngle * 180) / Math.PI - 90).toFixed(1)} ${cx} ${cy})`
        );
      }

      const makeWave = (yOffset: number, phaseOffset: number) => {
        const amp = ringR * 0.09 * Math.min(1, fillT * 7, (1 - fillT) * 7);
        const wl = ringR * 0.9;
        const baseY = cy + ringR + amp - fillT * (2 * ringR + 2 * amp) - yOffset;
        let startX = cx - ringR - wl * 2 + (((phaseOffset % wl) + wl) % wl);
        let d = `M ${startX.toFixed(1)} ${baseY.toFixed(1)} Q ${(startX + wl / 4).toFixed(1)} ${(baseY - amp).toFixed(1)} ${(startX + wl / 2).toFixed(1)} ${baseY.toFixed(1)}`;
        startX += wl / 2;
        while (startX < cx + ringR + wl) {
          d += ` T ${(startX + wl / 2).toFixed(1)} ${baseY.toFixed(1)}`;
          startX += wl / 2;
        }
        return `${d} V ${(cy + ringR + 8).toFixed(1)} H ${(cx - ringR - wl * 3).toFixed(1)} Z`;
      };

      if (wavePath && waveBackPath) {
        wavePath.setAttribute("d", makeWave(0, seq * ringR * 32));
        waveBackPath.setAttribute(
          "d",
          makeWave(ringR * 0.08, ringR * 0.45 - seq * ringR * 22)
        );
      }

      if (blobCircle && blobBackCircle) {
        blobCircle.style.opacity = fillT > 0 ? "1" : "0";
        if (fillT < 1) {
          blobCircle.setAttribute("clip-path", "url(#sangamx-signal-wave)");
        } else {
          blobCircle.removeAttribute("clip-path");
        }
        blobCircle.setAttribute("cx", lerp(cx, markDot[0], travelT).toFixed(1));
        blobCircle.setAttribute("cy", lerp(cy, markDot[1], travelT).toFixed(1));
        blobCircle.setAttribute("r", lerp(ringR, markDotR, travelT).toFixed(1));

        blobBackCircle.style.opacity = fillT > 0 && fillT < 1 ? "0.35" : "0";
        blobBackCircle.setAttribute("cx", String(cx));
        blobBackCircle.setAttribute("cy", String(cy));
        blobBackCircle.setAttribute("r", ringR.toFixed(1));
      }

      if (markGroup) {
        markGroup.style.opacity = String(markOpacity);
        const markScale = lerp(0.92, 1, markOpacity);
        markGroup.setAttribute(
          "transform",
          `translate(${cx * (1 - markScale)} ${cy * (1 - markScale)}) scale(${markScale})`
        );
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (isReduced || progress >= MERGE_START) {
        renderFrame(progress);
        return;
      }

      const driftAmp = layout.small ? 7 : 14;
      const repelRadius = layout.small ? 95 : 170;

      for (const n of nodes) {
        const t = now * 0.0005 * n.speed;
        const driftX =
          Math.sin(t + n.a) * driftAmp + Math.sin(t * 0.55 + n.b) * driftAmp * 0.5;
        const driftY =
          Math.cos(t * 0.8 + n.c) * driftAmp + Math.sin(t * 0.38 + n.d) * driftAmp * 0.5;

        let targetPx = 0;
        let targetPy = 0;
        if (pointer) {
          const ex = n.x + driftX + n.px - pointer[0];
          const ey = n.y + driftY + n.py - pointer[1];
          const dist = Math.hypot(ex, ey) || 1;
          if (dist < repelRadius) {
            targetPx = n.px + (ex / dist) * (repelRadius - dist) * 0.8;
            targetPy = n.py + (ey / dist) * (repelRadius - dist) * 0.8;
            const mag = Math.hypot(targetPx, targetPy);
            if (mag > repelRadius) {
              targetPx *= repelRadius / mag;
              targetPy *= repelRadius / mag;
            }
          }
        }

        const ease = targetPx || targetPy ? 0.16 : 0.045;
        n.px += (targetPx - n.px) * ease;
        n.py += (targetPy - n.py) * ease;
        n.dx = driftX + n.px;
        n.dy = driftY + n.py;

        // 1. Keep clear of central headline + buttons ellipse
        const kx = (n.x + n.dx - layout.keep[0]) / layout.keep[2];
        const ky = (n.y + n.dy - layout.keep[1]) / layout.keep[3];
        const kd = Math.hypot(kx, ky);
        if (kd < 1) {
          const push = 1 / (kd || 0.001);
          n.dx = layout.keep[0] + kx * push * layout.keep[2] - n.x;
          n.dy = layout.keep[1] + ky * push * layout.keep[3] - n.y;
        }

        // 2. Clamp inside safe viewport bounds (clear of Navbar, edges, and SCROLL hint)
        const clampedX = clamp(
          n.x + n.dx,
          layout.safeSide,
          layout.w - layout.safeSide
        );
        const clampedY = clamp(
          n.y + n.dy,
          layout.safeTop,
          layout.h - layout.safeBottom
        );
        n.dx = clampedX - n.x;
        n.dy = clampedY - n.y;
      }

      renderFrame(progress);
      rafId = requestAnimationFrame(tick);
    };

    const updateScroll = () => {
      if (isReduced) {
        progress = 0;
        renderFrame(0);
        return;
      }
      const rect = section.getBoundingClientRect();
      const runway = section.offsetHeight - window.innerHeight;
      progress = runway > 0 ? clamp(-rect.top / runway) : 0;
      renderFrame(progress);
      if (progress < MERGE_START && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointer = [e.clientX - rect.left, e.clientY - rect.top];
    };
    const onPointerLeave = () => {
      pointer = null;
    };

    const onResize = () => {
      measure();
      updateScroll();
    };

    measure();
    updateScroll();
    if (!isReduced) {
      rafId = requestAnimationFrame(tick);
    }

    document.fonts?.ready.then(onResize);
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    ro?.observe(stage);

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className={`relative -mt-[68px] md:-mt-20 bg-background ${
        reducedMotion ? "h-[100svh]" : "h-[310vh]"
      }`}
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-center pt-[68px] md:pt-20"
      >
        {/* Warm Radial Ambient Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,122,47,0.11)_0%,rgba(31,21,11,0.35)_45%,transparent_75%)]"
        />

        {/* Living Constellation & Scroll-to-Brand SVG Stage */}
        <svg
          ref={svgRef}
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 h-full w-full z-10"
        >
          <defs>
            <clipPath id="sangamx-signal-wave">
              <path data-wave d="" />
            </clipPath>
            <clipPath id="sangamx-signal-wave-back">
              <path data-wave-back d="" />
            </clipPath>
          </defs>

          {/* Twinkling ambient dust specks */}
          <g data-sky fill="#e07a2f">
            {SKY_SPECKS.map(([x, y, r, op], i) => (
              <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} opacity={op} />
            ))}
          </g>

          {/* Dynamic connecting lines locked to live dot positions */}
          <path
            data-links
            d=""
            fill="none"
            stroke="#e07a2f"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Converging ring stroke */}
          <circle
            data-ring
            cx="720"
            cy="450"
            r="130"
            fill="none"
            stroke="#e07a2f"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />

          {/* Liquid wave back-layer & main accent fill blob */}
          <circle
            data-blob-back
            cx="720"
            cy="450"
            r="130"
            fill="#e07a2f"
            clipPath="url(#sangamx-signal-wave-back)"
            style={{ opacity: 0 }}
          />
          <circle
            data-blob
            cx="720"
            cy="450"
            r="130"
            fill="#e07a2f"
            style={{ opacity: 0 }}
          />

          {/* 6 Floating Capability Dots */}
          {HERO_COPY.orbitalNodes.map((label, idx) => (
            <circle
              key={`dot-${label}`}
              data-dot
              cx="0"
              cy="0"
              r={idx % 2 === 0 ? 7 : 5}
              fill="#e07a2f"
            />
          ))}

          {/* 6 Floating Capability Labels */}
          {HERO_COPY.orbitalNodes.map((label) => (
            <g key={`label-${label}`} data-label>
              <text
                x="0"
                y="0"
                textAnchor="middle"
                fill="#fdf6dc"
                fillOpacity="0.82"
                fontSize="13"
                fontWeight="500"
                className="hidden sm:block"
              >
                {label}
              </text>
            </g>
          ))}

          {/* Giant "sangamx." Final Wordmark Reveal */}
          <g data-mark style={{ opacity: 0 }}>
            <text
              data-mark-text
              x="720"
              y="450"
              textAnchor="middle"
              fill="#fdf6dc"
              fontWeight="800"
              letterSpacing="-0.04em"
            >
              sangam
              <tspan fill="#e07a2f">x</tspan>
            </text>
          </g>
        </svg>

        {/* Central Headline & Dual Pill CTAs (Clean & Compact) */}
        <div className="container-editorial relative z-20 flex flex-col items-center text-center">
          <div
            ref={centerContentRef}
            className="flex flex-col items-center max-w-2xl"
          >
            <h1 id="hero-title" className="hero-headline text-cream">
              {HERO_COPY.line1}{" "}
              <span className="text-accent">{HERO_COPY.highlightWord}</span>{" "}
              <span className="block">{HERO_COPY.line2}</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed font-normal">
              {HERO_COPY.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton dataCursor="WORK">
                <PillButton
                  href={HERO_COPY.primaryCta.href}
                  label={HERO_COPY.primaryCta.label}
                  variant="cream"
                  icon="arrow"
                  size="md"
                />
              </MagneticButton>

              <MagneticButton dataCursor="SERVICES">
                <PillButton
                  href={HERO_COPY.secondaryCta.href}
                  label={HERO_COPY.secondaryCta.label}
                  variant="outline"
                  icon="up-right"
                  size="md"
                />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-semibold tracking-[0.22em] text-muted uppercase">
            Scroll
          </span>
          <span className="h-4 w-px bg-accent/85" />
        </div>
      </div>
    </section>
  );
}
