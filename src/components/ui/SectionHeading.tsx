import { cn } from "@/lib/utils";

type Props = {
  supertitle?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  supertitle,
  title,
  subtitle,
  light = false,
  align = "center",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {supertitle && (
        <p
          className={cn(
            "mb-3 font-heading text-xs font-semibold uppercase tracking-[0.25em]",
            light ? "text-medicare-accent" : "text-medicare-accent"
          )}
        >
          {supertitle}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-[2.75rem]",
          light ? "text-white" : "text-medicare-dark"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            light ? "text-white/75" : "text-medicare-gray"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-6 h-1 w-16 bg-medicare-accent",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
