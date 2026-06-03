"use client";

import { WORKING_HOURS } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function WorkingHours() {
  return (
    <section id="hours" className="w-full bg-medicare-dark py-16 sm:py-20 lg:py-24">
      <Container>
        <AnimateIn>
          <SectionHeading
            supertitle="OPENING HOURS"
            title="When we are available"
            subtitle="Visit us during our working hours or book an appointment online."
            light
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="mx-auto max-w-2xl overflow-hidden border border-white/10">
            {WORKING_HOURS.map((row, i) => (
              <div
                key={row.day}
                className={`flex flex-col gap-1 px-4 py-4 transition-colors hover:bg-white/5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5 ${
                  i % 2 === 0 ? "bg-white/5" : "bg-transparent"
                }`}
              >
                <span className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                  {row.day}
                </span>
                <span
                  className={`text-sm ${
                    row.hours === "Closed"
                      ? "text-medicare-alternate"
                      : "text-white/70"
                  }`}
                >
                  {row.hours}
                </span>
              </div>
            ))}
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
