import { AnimatedAccentLine } from "@/Components/MotionReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  showRuleLines?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  showRuleLines = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-2.5",
        isCenter ? "items-center text-center mx-auto max-w-3xl" : "items-start text-left",
        className
      )}
    >
      {eyebrow && !showRuleLines && (
        <div className="inline-flex items-center gap-2.5">
          <AnimatedAccentLine
            origin="left"
            className="h-[2px] w-7 bg-brand-red shrink-0"
          />
          <span
            className={cn(
              "text-xs font-semibold uppercase tracking-wider",
              isDark ? "text-inverse-primary" : "text-primary"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}

      {showRuleLines ? (
        <div className="flex items-center justify-center gap-4 w-full">
          <AnimatedAccentLine
            origin="right"
            delay={0.12}
            className="hidden sm:block h-[2px] w-12 md:w-20 bg-brand-red shrink-0"
          />
          <h2
            className={cn(
              "font-headline text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-tight text-balance",
              isDark ? "text-inverse-on-surface" : "text-on-surface"
            )}
          >
            {title}
          </h2>
          <AnimatedAccentLine
            origin="left"
            delay={0.12}
            className="hidden sm:block h-[2px] w-12 md:w-20 bg-brand-red shrink-0"
          />
        </div>
      ) : (
        <h2
          className={cn(
            "font-headline text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-tight text-balance",
            isDark ? "text-inverse-on-surface" : "text-on-surface"
          )}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className={cn(
            "text-[15px] sm:text-base leading-relaxed max-w-2xl",
            isDark ? "text-inverse-on-surface/80" : "text-on-surface-variant"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
