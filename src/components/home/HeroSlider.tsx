"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/data";
import { Button } from "@/components/ui/Button";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

export function HeroSlider() {
  const [[index, direction], setIndex] = useState([0, 0]);
  const slide = HERO_SLIDES[index];

  const paginate = (newDirection: number) => {
    setIndex([
      (index + newDirection + HERO_SLIDES.length) % HERO_SLIDES.length,
      newDirection,
    ]);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(([i]) => [(i + 1) % HERO_SLIDES.length, 1]);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative h-[70vh] min-h-[480px] w-full overflow-hidden sm:h-[80vh] sm:min-h-[560px] lg:h-[90vh] lg:min-h-[640px]"
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <SafeImage
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-medicare-dark/85 via-medicare-dark/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full w-full flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl"
          >
            <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.3em] text-medicare-accent">
              {slide.supertitle}
            </p>
            <h1 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/80">{slide.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={slide.cta.href} variant="alternate">
                {slide.cta.label}
              </Button>
              <Button href="#about" variant="outline">
                FIND OUT MORE
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 left-0 right-0 z-10 flex w-full items-center justify-between px-4 sm:bottom-8 sm:px-6 md:px-8 lg:px-10 xl:px-14">
        <div className="flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex([i, i > index ? 1 : -1])}
              className={`h-1 transition-all duration-300 ${
                i === index
                  ? "w-10 bg-medicare-accent"
                  : "w-6 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => paginate(-1)}
            className="flex h-12 w-12 items-center justify-center border border-white/30 text-white transition-colors hover:border-medicare-accent hover:bg-medicare-accent"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            className="flex h-12 w-12 items-center justify-center border border-white/30 text-white transition-colors hover:border-medicare-accent hover:bg-medicare-accent"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
