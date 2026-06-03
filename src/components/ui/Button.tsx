import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "alternate";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  onClick,
  type = "button",
}: Props) {
  const styles = cn(
    "inline-flex items-center justify-center px-8 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300",
    variant === "primary" &&
      "bg-medicare-accent text-white hover:bg-medicare-accent-dark",
    variant === "alternate" &&
      "bg-medicare-alternate text-white hover:opacity-90",
    variant === "outline" &&
      "border-2 border-white text-white hover:bg-white hover:text-medicare-dark",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
