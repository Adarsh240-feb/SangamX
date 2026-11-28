import { ProcessStep as ProcessStepType } from "@/lib/types";

interface ProcessStepProps {
  step: ProcessStepType;
  index: number;
}

const stepHeights = [
  "lg:min-h-[340px]",
  "lg:min-h-[395px]",
  "lg:min-h-[450px]",
  "lg:min-h-[505px]",
];

export function ProcessStep({ step, index }: ProcessStepProps) {
  const heightClass = stepHeights[index] || "lg:min-h-[300px]";

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-card bg-accent text-[#120c07] p-6 sm:p-7 transition-transform duration-350 ease-expo hover:-translate-y-1.5 ${heightClass}`}
    >
      {/* Top index + Hytz-inspired dashed rule & subtle wave */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold tracking-widest">
            {step.number}
          </span>
          <span className="font-mono text-[11px] font-semibold opacity-75">
            {step.subtitle}
          </span>
        </div>

        <div className="my-4 border-t border-dashed border-[#120c07]/30" />

        {/* Subtle scalloped divider SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 22"
          className="w-full h-4 opacity-35 mb-4"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 18 Q30 2 60 18 T120 18 T180 18 T240 18"
            stroke="#120c07"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Bottom Title + Description */}
      <div className="mt-auto">
        <h3 className="text-3xl sm:text-4xl font-light tracking-[-0.03em] text-[#120c07]">
          {step.title}
        </h3>

        <p className="mt-3 text-sm font-medium leading-relaxed text-[#120c07]/85">
          {step.description}
        </p>

        <ul className="mt-4 pt-3 border-t border-[#120c07]/15 space-y-1 font-mono text-[11px] font-semibold text-[#120c07]/80">
          {step.details.map((detail) => (
            <li key={detail} className="flex items-center gap-1.5">
              <span>•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
