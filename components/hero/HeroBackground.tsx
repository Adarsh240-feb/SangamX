import { HERO_COPY } from "@/data/site";

/**
 * Hytz-inspired geometric constellation ring around the hero focal area.
 * Uses pure CSS/SVG hairlines and floating capability nodes for zero WebGL overhead.
 */
export function HeroBackground() {
  const nodes = [
    { label: HERO_COPY.orbitalNodes[0], pos: "top-[10%] left-1/2 -translate-x-1/2", dotSize: "w-3.5 h-3.5" },
    { label: HERO_COPY.orbitalNodes[1], pos: "top-[24%] left-[8%] lg:left-[13%]", dotSize: "w-2.5 h-2.5" },
    { label: HERO_COPY.orbitalNodes[2], pos: "top-[24%] right-[7%] lg:right-[12%]", dotSize: "w-2.5 h-2.5" },
    { label: HERO_COPY.orbitalNodes[3], pos: "bottom-[22%] left-[7%] lg:left-[14%]", dotSize: "w-3 h-3" },
    { label: HERO_COPY.orbitalNodes[4], pos: "bottom-[20%] right-[8%] lg:right-[13%]", dotSize: "w-3 h-3" },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Warm Radial Ambient Depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,122,47,0.12)_0%,rgba(31,21,11,0.35)_45%,transparent_75%)]" />

      {/* Subtle Polygon Hairlines (desktop) */}
      <svg
        className="hidden md:block absolute inset-0 w-full h-full opacity-35"
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <polygon
          points="720,96 1190,220 1160,610 280,600 245,220"
          stroke="rgba(224, 122, 47, 0.35)"
          strokeWidth="1"
        />
        <circle cx="145" cy="180" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
        <circle cx="380" cy="110" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
        <circle cx="1050" cy="120" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
        <circle cx="1310" cy="360" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
        <circle cx="180" cy="490" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
        <circle cx="1220" cy="690" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
        <circle cx="520" cy="740" r="1.5" fill="#e07a2f" fillOpacity="0.45" />
      </svg>

      {/* Capability Constellation Nodes (desktop only so mobile hero stays clean) */}
      <div className="hidden md:block">
        {nodes.map((node) => (
          <div
            key={node.label}
            className={`absolute ${node.pos} flex flex-col items-center gap-2 text-center`}
          >
            <span
              className={`${node.dotSize} rounded-full bg-accent shadow-[0_0_16px_rgba(224,122,47,0.65)]`}
            />
            <span className="text-[13px] font-medium tracking-tight text-cream/75 max-w-[130px] leading-snug">
              {node.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
