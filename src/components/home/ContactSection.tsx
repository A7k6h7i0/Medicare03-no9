"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function ContactSection() {
  return (
    <section id="contact" className="w-full bg-medicare-dark py-16 sm:py-20 lg:py-24">
      <Container>
        <AnimateIn>
          <SectionHeading
            supertitle="CONTACT"
            title="Get in touch with us"
            subtitle="Sed magna nulla, pulvinar vel ante vel, fringilla vulputate nibh."
            light
          />
        </AnimateIn>

        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <AnimateIn delay={0.1}>
            <div className="space-y-8">
              {[
                { icon: Phone, label: "Phone", value: SITE.phone },
                { icon: Mail, label: "Email", value: SITE.email },
                { icon: MapPin, label: "Address", value: SITE.address },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-medicare-accent text-white">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-xs font-semibold uppercase tracking-wider text-medicare-accent">
                      {item.label}
                    </p>
                    <p className="mt-1 text-white/80">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <form
              className="space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-white/20 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-medicare-accent"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-white/20 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-medicare-accent"
              />
              <textarea
                rows={4}
                placeholder="Your Message"
                className="w-full resize-none border border-white/20 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-medicare-accent"
              />
              <Button type="submit" variant="alternate">
                Send Message
              </Button>
            </form>
          </AnimateIn>
        </div>
      </Container>
    </section>
  );
}
