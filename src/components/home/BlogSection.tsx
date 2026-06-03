"use client";

import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";

export function BlogSection() {
  return (
    <section id="blog" className="w-full py-16 sm:py-20 lg:py-24">
      <Container>
        <AnimateIn>
          <SectionHeading
            supertitle="BLOG"
            title="Recent posts"
            subtitle="Stay informed with the latest health tips and medical news."
          />
        </AnimateIn>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {BLOG_POSTS.map((post, i) => (
            <AnimateIn key={post.title} delay={i * 0.15}>
              <article className="group flex flex-col overflow-hidden border border-medicare-border bg-white sm:flex-row">
                <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-72">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 288px"
                  />
                </div>
                <div className="flex flex-col justify-center p-8">
                  <span className="mb-3 flex items-center gap-2 text-sm text-medicare-gray">
                    <Calendar className="h-4 w-4 text-medicare-accent" />
                    {post.date}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-medicare-dark transition-colors group-hover:text-medicare-accent">
                    {post.title}
                  </h3>
                  <Link
                    href="#"
                    className="mt-4 inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-medicare-accent"
                  >
                    Read more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </AnimateIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
