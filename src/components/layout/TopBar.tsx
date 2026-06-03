import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/data";

export function TopBar() {
  return (
    <div className="hidden border-b border-medicare-border bg-medicare-gray-light lg:block">
      <div className="flex w-full items-center justify-between px-4 py-2.5 text-sm text-medicare-gray sm:px-6 md:px-8 lg:px-10 xl:px-14">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-medicare-accent" />
            {SITE.phone}
          </span>
          <span className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-medicare-accent" />
            {SITE.email}
          </span>
        </div>
        <div className="hidden items-center gap-6 xl:flex">
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-medicare-accent" />
            {SITE.address}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-medicare-accent" />
            Mon – Fri: 8:00 AM – 7:00 PM
          </span>
        </div>
      </div>
    </div>
  );
}
