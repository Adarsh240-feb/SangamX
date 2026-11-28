import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  tag,
  title,
  highlight,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? "text-center mx-auto max-w-3xl flex flex-col items-center" : "max-w-3xl"
      } ${className}`}
    >
      {tag && (
        <Reveal direction="up" delay={0.02}>
          <div className="eyebrow-label mb-3">{tag}</div>
        </Reveal>
      )}

      <Reveal direction="up" delay={0.07}>
        <h2 className="section-headline text-foreground">
          {title}
          {highlight && (
            <>
              {" "}
              <span className="text-accent">{highlight}</span>
            </>
          )}
        </h2>
      </Reveal>

      {description && (
        <Reveal direction="up" delay={0.12}>
          <p
            className={`mt-4 text-base md:text-lg text-muted leading-relaxed max-w-2xl font-normal ${
              isCenter ? "mx-auto text-center" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
