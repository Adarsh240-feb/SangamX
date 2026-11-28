import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface PillButtonProps {
  href: string;
  label: string;
  variant?: "accent" | "cream" | "dark" | "outline";
  icon?: "arrow" | "up-right";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  dataCursor?: string;
}

export function PillButton({
  href,
  label,
  variant = "accent",
  icon = "up-right",
  size = "md",
  className = "",
  onClick,
  dataCursor,
}: PillButtonProps) {
  const Icon = icon === "arrow" ? ArrowRight : ArrowUpRight;

  const variantClasses = {
    accent:
      "bg-accent text-[#120c07] hover:bg-accent-hover shadow-[0_12px_32px_rgba(224,122,47,0.22)]",
    cream:
      "bg-cream text-[#120c07] hover:bg-[#f3e9c6] shadow-[0_12px_30px_rgba(0,0,0,0.28)]",
    dark: "bg-[#0b0805] text-cream border border-cream/15 hover:border-accent/60",
    outline:
      "bg-elevated/80 text-cream border border-cream/20 hover:border-accent hover:bg-surface",
  }[variant];

  const badgeClasses = {
    accent: "bg-[#120c07] text-cream",
    cream: "bg-accent text-[#120c07]",
    dark: "bg-accent text-[#120c07]",
    outline: "bg-cream/10 text-accent group-hover:bg-accent group-hover:text-[#120c07]",
  }[variant];

  const sizeClasses = {
    sm: "h-10 pl-4 pr-1.5 text-[13px] gap-2.5",
    md: "h-12 pl-6 pr-1.5 text-sm gap-3.5",
    lg: "h-14 pl-7 pr-2 text-[15px] gap-4",
  }[size];

  const badgeSizeClasses = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-10 h-10",
  }[size];

  return (
    <Link
      href={href}
      onClick={onClick}
      data-cursor={dataCursor}
      className={`group inline-flex items-center justify-between rounded-pill font-semibold tracking-tight transition-all duration-300 ease-expo ${variantClasses} ${sizeClasses} ${className}`}
    >
      <span className="whitespace-nowrap">{label}</span>
      <span
        className={`flex items-center justify-center rounded-full transition-transform duration-300 ease-spring group-hover:scale-105 ${badgeClasses} ${badgeSizeClasses}`}
      >
        <Icon className="w-4 h-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
