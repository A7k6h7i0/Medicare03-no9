"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { IMAGES } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function AboutSection() {
  return (
    <section id="about" className="w-full py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimateIn className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <SafeImage
                src={IMAGES.about}
                alt="About Medicare Clinic"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 hidden h-32 w-32 border-8 border-medicare-accent bg-medicare-accent/20 sm:-bottom-6 sm:-right-6 sm:h-48 sm:w-48 lg:block" />
          </AnimateIn>

          <AnimateIn delay={0.15}>
            <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-medicare-accent">
              ABOUT US
            </p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-medicare-dark md:text-4xl">
              Eodem modo typi, qui nunc nobis videntur parum clari
            </h2>
            <div className="mt-6 h-1 w-16 bg-medicare-accent" />
            <p className="mt-6 text-medicare-gray leading-relaxed">
              Eodem modo typi, qui nunc nobis videntur parum clari, fiant
              sollemnes in futurum. Lorem ipsum dolor sit amet, consectetuer
              adipiscing elit, sed diam nonummy nibh euismod tincidunt ut
              laoreet dolore magna aliquam erat volutpat.
            </p>
            <p className="mt-4 text-medicare-gray leading-relaxed">
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam
              erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci
              tation ulla.
            </p>
            <div className="mt-8">
              <Button href="#contact" variant="primary">
                FIND OUT MORE
              </Button>
            </div>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
