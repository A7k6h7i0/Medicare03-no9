"use client";

import { motion } from "framer-motion";
import { Calendar, User } from "lucide-react";
import { DOCTORS } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function BookingSection() {
  return (
    <section id="appointments" className="w-full bg-medicare-gray-light py-16 sm:py-20 lg:py-24">
      <Container>
        <AnimateIn>
          <SectionHeading
            supertitle="APPOINTMENTS"
            title="Book a visit with our doctors"
            subtitle="Select the doctor you prefer and book a visit with him or her in a matter of minutes."
          />
        </AnimateIn>

        <AnimateIn delay={0.15}>
          <motion.form
            className="w-full bg-white p-6 shadow-card sm:p-8 md:p-12"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block font-heading text-xs font-semibold uppercase tracking-wider text-medicare-dark">
                  Your Name (required)
                </label>
                <input
                  type="text"
                  required
                  className="w-full border border-medicare-border px-4 py-3.5 text-sm outline-none transition-colors focus:border-medicare-accent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="mb-2 block font-heading text-xs font-semibold uppercase tracking-wider text-medicare-dark">
                  Your Email (required)
                </label>
                <input
                  type="email"
                  required
                  className="w-full border border-medicare-border px-4 py-3.5 text-sm outline-none transition-colors focus:border-medicare-accent"
                  placeholder="john@email.com"
                />
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-wider text-medicare-dark">
                  <User className="h-4 w-4 text-medicare-accent" />
                  Choose a doctor
                </label>
                <select className="w-full appearance-none border border-medicare-border bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-medicare-accent">
                  <option value="">Select your doctor</option>
                  {DOCTORS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-wider text-medicare-dark">
                  <Calendar className="h-4 w-4 text-medicare-accent" />
                  Select appointment date
                </label>
                <input
                  type="date"
                  className="w-full border border-medicare-border px-4 py-3.5 text-sm outline-none transition-colors focus:border-medicare-accent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block font-heading text-xs font-semibold uppercase tracking-wider text-medicare-dark">
                  Additional Message
                </label>
                <textarea
                  rows={4}
                  className="w-full resize-none border border-medicare-border px-4 py-3.5 text-sm outline-none transition-colors focus:border-medicare-accent"
                  placeholder="Fusce luctus varius sapien, a suscipit ex dictum non."
                />
              </div>
            </div>
            <div className="mt-8 text-center">
              <Button type="submit" variant="alternate">
                Book Appointment
              </Button>
            </div>
          </motion.form>
        </AnimateIn>
      </Container>
    </section>
  );
}
