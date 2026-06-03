"use client";

import {
  Heart,
  Activity,
  Scissors,
  Accessibility,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

const icons = {
  heart: Heart,
  activity: Activity,
  scissors: Scissors,
  accessibility: Accessibility,
};

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-16 sm:py-20 lg:py-24">
      <Container className="mb-10 sm:mb-12">
        <AnimateIn>
          <SectionHeading
            supertitle="OUR SERVICES"
            title="Comprehensive medical care"
            subtitle="We provide a wide range of healthcare services to meet all your medical needs."
          />
        </AnimateIn>
      </Container>

      <div className="grid w-full grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => {
          const Icon = icons[service.icon as keyof typeof icons];
          return (
            <AnimateIn key={service.title} delay={i * 0.1} className="h-full w-full">
              <div className="group relative h-full overflow-hidden border-b border-medicare-border bg-white p-6 transition-all duration-300 hover:border-medicare-accent hover:shadow-card sm:border-b-0 sm:border-r sm:p-8 sm:last:border-r-0">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-medicare-accent/5 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center text-medicare-accent transition-colors group-hover:bg-medicare-accent group-hover:text-white">
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-medicare-dark">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-medicare-gray">
                    {service.text}
                  </p>
                  <button
                    type="button"
                    className="mt-5 inline-flex items-center gap-1 font-heading text-xs font-bold uppercase tracking-wider text-medicare-accent opacity-0 transition-all group-hover:opacity-100"
                  >
                    Learn more <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </AnimateIn>
          );
        })}
      </div>
    </section>
  );
}
