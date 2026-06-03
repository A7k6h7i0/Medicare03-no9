"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTERS } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function CountersSection() {
  return (
    <section className="relative overflow-hidden bg-medicare-accent py-20">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-white" />
      </div>
      <div className="relative w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
          {COUNTERS.map((counter, i) => (
            <AnimateIn key={counter.label} delay={i * 0.1}>
              <div className="text-center text-white">
                <p className="font-heading text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
                  <Counter value={counter.value} suffix={counter.suffix} />
                </p>
                <p className="mt-2 font-heading text-sm font-semibold uppercase tracking-wider text-white/80">
                  {counter.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
