"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { motion } from "framer-motion";
import { TEAM } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function TeamSection() {
  return (
    <section id="doctors" className="w-full bg-medicare-gray-light py-16 sm:py-20 lg:py-24">
      <Container className="mb-10 sm:mb-12">
        <AnimateIn>
          <SectionHeading
            supertitle="OUR TEAM"
            title="Meet our doctors"
            subtitle="Select the doctor you prefer and book a visit with him or her in a matter of minutes."
          />
        </AnimateIn>
      </Container>

      <div className="grid w-full grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((member, i) => (
          <AnimateIn key={member.name} delay={i * 0.1} className="h-full w-full">
            <motion.div
              className="group h-full overflow-hidden border-b border-medicare-border bg-white shadow-card sm:border-b-0 sm:border-r sm:last:border-r-0"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden sm:aspect-[4/5]">
                <SafeImage
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority={member.name === "George Button"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-medicare-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0 sm:p-5">
                  <div className="flex gap-2">
                    {["f", "t", "in"].map((s) => (
                      <span
                        key={s}
                        className="flex h-8 w-8 items-center justify-center bg-medicare-accent text-xs font-bold text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 text-center sm:p-6">
                <h3 className="font-heading text-base font-bold text-medicare-dark sm:text-lg">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-medicare-accent">{member.role}</p>
              </div>
            </motion.div>
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
