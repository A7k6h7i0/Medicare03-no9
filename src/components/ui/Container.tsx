import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** No horizontal padding — true edge-to-edge */
  bleed?: boolean;
  as?: "div" | "section";
};

export function Container({
  children,
  className,
  bleed = false,
  as: Tag = "div",
}: Props) {
  return (
    <Tag
      className={cn(
        "w-full max-w-[100vw]",
        !bleed && "px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14",
        className
      )}
    >
      {children}
    </Tag>
  );
}
