interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "w-7 h-7" }: TechIconProps) {
  switch (name) {
    case "React":
    case "React Native":
      return (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className={`${className} text-[#61dafb]`}>
          <circle cx="0" cy="0" r="2.05" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 180 180" className={className}>
          <circle cx="90" cy="90" r="85" fill="#120c07" stroke="rgba(253,246,220,0.3)" strokeWidth="6" />
          <path d="M149.508 157.52L69.142 54H54V125.97H66.8136V73.6828L137.663 164.845C141.879 162.709 145.839 160.252 149.508 157.52Z" fill="#fdf6dc" />
          <rect x="115" y="54" width="13" height="72" fill="#fdf6dc" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect width="100" height="100" rx="18" fill="#3178C6" />
          <path d="M57 68.5c2.3 1.5 5.5 2.5 9 2.5 6 0 9-3 9-7.5 0-11-16.5-6.5-16.5-16.5 0-5.5 4.5-9.5 12-9.5 4 0 7.5 1 9.5 2.5l-2.5 5.5c-2-1.2-4.5-2-7.5-2-4 0-6.5 2-6.5 4.5 0 10.5 16.5 6 16.5 16.5 0 6.5-5 10.5-13.5 10.5-4.5 0-8.5-1.2-11-2.8L57 68.5zM29 44h22v6H40v25h-6V50H29v-6z" fill="#FFFFFF" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-[#38bdf8] fill-current`}>
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-emerald-400`}>
          <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm-1 14.5v-6l-5-2.8v5.8l5 3zm7-3l-5 2.8v-6l5-2.8v6z" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-emerald-400`}>
          <path d="M12 1.5C11.5 2.8 11.2 4.3 11 5.8 9.3 8.3 7 11.5 7 15.5c0 3.3 2.2 6 5 6.5.3.1.7.1 1 0 2.8-.5 5-3.2 5-6.5 0-4-2.3-7.2-4-9.7-.2-1.5-.5-3-1-4.3zm-.1 18.2V8.1c.3.5.7 1 1 1.5.8 1.4 2.1 3.5 2.1 5.9 0 2.3-1.4 4.1-3.1 4.2z" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-sky-400`} fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M3.89 15.67L5.8 3.52a.8.8 0 0 1 1.5-.22l2.36 4.41z" fill="#FFA000" />
          <path d="M12.91 8.87l-2.02-3.85a.8.8 0 0 0-1.44 0L3.89 15.67l7.53 4.23a2.91 2.91 0 0 0 2.98 0l5.7-3.21z" fill="#FFCA28" />
          <path d="M13.5 19.55l6.6-3.71a.8.8 0 0 0 .39-.94L18 8.1l-4.5 11.45z" fill="#F44336" />
        </svg>
      );
    case "Framer Motion":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-accent`}>
          <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
        </svg>
      );
    case "GSAP":
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#88CE02" />
          <path d="M30 65L55 25L45 50L70 35L45 75L55 50Z" fill="#120c07" />
        </svg>
      );
    case "Three.js":
      return (
        <svg viewBox="0 0 100 100" className={`${className} fill-none stroke-current text-cream stroke-2`}>
          <path d="M50 15 L85 35 L85 75 L50 95 L15 75 L15 35 Z" />
          <path d="M50 15 L50 95" />
          <path d="M15 35 L85 75" />
          <path d="M85 35 L15 75" />
        </svg>
      );
    case "Lenis":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-accent`} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 17c4-10 12-10 16 0" strokeLinecap="round" />
          <circle cx="12" cy="8" r="2.2" fill="currentColor" />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-cream`}>
          <path d="M12 3L22 20H2L12 3Z" />
        </svg>
      );
    case "Git & GitHub":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current text-cream`}>
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className={`${className} text-cream`} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="6" y="3" width="6" height="6" rx="3" />
          <rect x="12" y="3" width="6" height="6" rx="3" />
          <rect x="6" y="9" width="6" height="6" rx="3" />
          <circle cx="15" cy="12" r="3" />
          <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0z" />
        </svg>
      );
    default:
      return <span className="inline-block w-3 h-3 rounded-full bg-accent" />;
  }
}
