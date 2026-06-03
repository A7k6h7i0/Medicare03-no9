import Link from "next/link";
import { FOOTER_SERVICES, SITE, BLOG_POSTS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-medicare-border bg-medicare-gray-light">
      <div className="grid w-full gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4 lg:px-10 xl:px-14">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-medicare-accent">
              <span className="font-heading text-lg font-bold text-white">M</span>
            </span>
            <span className="font-heading text-xl font-bold text-medicare-dark">
              {SITE.name}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-medicare-gray">
            Sed magna nulla, pulvinar vel ante vel, fringilla vulputate nibh. In
            placerat facilisis tincidunt.
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-medicare-dark">
            Recent Posts
          </h4>
          <ul className="space-y-3">
            {BLOG_POSTS.map((post) => (
              <li key={post.title}>
                <Link
                  href="#blog"
                  className="text-sm text-medicare-gray transition-colors hover:text-medicare-accent"
                >
                  {post.date} — {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-medicare-dark">
            Our Services
          </h4>
          <ul className="space-y-2">
            {FOOTER_SERVICES.map((service) => (
              <li key={service}>
                <Link
                  href="#services"
                  className="text-sm text-medicare-gray transition-colors hover:text-medicare-accent"
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-medicare-dark">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-medicare-gray">
            <li>{SITE.phone}</li>
            <li>{SITE.email}</li>
            <li>{SITE.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-medicare-border py-6 text-center text-sm text-medicare-gray">
        {SITE.copyright}
      </div>
    </footer>
  );
}
