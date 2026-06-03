"use client";

import {
  Stethoscope,
  ClipboardList,
  Clock,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { ICON_BOXES } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";

const icons = {
  stethoscope: Stethoscope,
  clipboard: ClipboardList,
  clock: Clock,
};

export function IconBoxes() {
  return (
    <section className="relative z-20 -mt-12 w-full pb-12 sm:-mt-16 sm:pb-16">
      <div className="grid w-full grid-cols-1 gap-0 md:grid-cols-3">
        {ICON_BOXES.map((box, i) => {
          const Icon = icons[box.icon as keyof typeof icons];
          return (
            <AnimateIn key={box.title} delay={i * 0.1}>
              <div className="group flex h-full flex-col border-y border-medicare-border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 md:border-r-0 md:border-l-0 md:p-10 md:first:border-l md:last:border-r">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-medicare-accent/10 text-medicare-accent transition-colors group-hover:bg-medicare-accent group-hover:text-white">
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-xl font-bold text-medicare-dark">
                  {box.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-medicare-gray">
                  {box.text}
                </p>
                <Link
                  href={box.link.href}
                  className="mt-6 inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-medicare-accent transition-colors hover:text-medicare-accent-dark"
                >
                  {box.link.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </AnimateIn>
          );
        })}
      </div>
    </section>
  );
}
