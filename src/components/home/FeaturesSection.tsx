"use client";

import {
  UserCheck,
  Ambulance,
  Microscope,
  Headphones,
} from "lucide-react";
import { FEATURES } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

const icons = {
  "user-check": UserCheck,
  ambulance: Ambulance,
  microscope: Microscope,
  headphones: Headphones,
};

export function FeaturesSection() {
  return (
    <section className="w-full bg-medicare-gray-light py-16 sm:py-20 lg:py-24">
      <Container>
        <AnimateIn>
          <SectionHeading
            supertitle="WHY CHOOSE US"
            title="The best medical care for you"
          />
        </AnimateIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = icons[feature.icon as keyof typeof icons];
            return (
              <AnimateIn key={feature.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-medicare-accent/30 text-medicare-accent transition-all duration-300 hover:border-medicare-accent hover:bg-medicare-accent hover:text-white">
                    <Icon className="h-9 w-9" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-medicare-dark">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-medicare-gray">
                    {feature.text}
                  </p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
