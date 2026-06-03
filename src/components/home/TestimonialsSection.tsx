"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  const testimonial = TESTIMONIALS[index];

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24">
      <Container>
        <AnimateIn>
          <SectionHeading
            supertitle="TESTIMONIALS"
            title="What our patients say"
          />
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="relative w-full text-center lg:max-w-4xl lg:mx-auto">
            <Quote className="mx-auto mb-8 h-12 w-12 text-medicare-accent/30" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-lg italic leading-relaxed text-medicare-gray md:text-xl">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="mt-8">
                  <p className="font-heading text-lg font-bold text-medicare-dark">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-medicare-accent">{testimonial.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex justify-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? "w-8 bg-medicare-accent"
                      : "w-2 bg-medicare-border hover:bg-medicare-accent/50"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimateIn>
      </Container>
    </section>
  );
}
