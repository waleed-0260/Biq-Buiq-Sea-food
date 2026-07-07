import Link from "next/link";
import { Camera, Users, MapPin, Phone, Navigation } from "lucide-react";
import { restaurantInfo, hoursByDay } from "@/lib/data/info";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-light">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-heading text-2xl tracking-wide text-cream">
              老爸子 <span className="text-ember">BiuBiuQ</span>
            </span>
            <p className="mt-3 text-sm text-cream/60">
              Outdoor charcoal seafood BBQ, hidden in the heart of Taman Mutiara Barat, Cheras.
            </p>
            <p className="mt-3 inline-block rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-cream/70">
              Non-Halal
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm tracking-wide text-ember">Find Us</h3>
            <div className="mt-3 flex items-start gap-2 text-sm text-cream/70">
              <MapPin className="mt-0.5 size-4 shrink-0 text-seafoam" />
              <span>{restaurantInfo.address}</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm text-cream/70">
              <Phone className="size-4 shrink-0 text-seafoam" />
              <a href={restaurantInfo.phoneHref} className="hover:text-cream">
                {restaurantInfo.phoneDisplay}
              </a>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-lg bg-white/5 p-3 text-xs text-cream/60">
              <Navigation className="mt-0.5 size-4 shrink-0 text-glow" />
              <span>
                Hard to find? Use Waze and search:{" "}
                <span className="text-cream">{restaurantInfo.wazeSearchTerm}</span>
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm tracking-wide text-ember">Hours</h3>
            <ul className="mt-3 space-y-1 text-sm">
              {hoursByDay.map((d) => (
                <li key={d.day} className="flex items-center justify-between gap-4">
                  <span className="text-cream/60">{d.short}</span>
                  <span className={d.closed ? "font-bold text-red-400" : "text-cream/80"}>
                    {d.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm tracking-wide text-ember">Follow Along</h3>
            <div className="mt-3 flex gap-3">
              <a
                href={restaurantInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-full bg-white/5 text-cream/70 transition-colors hover:bg-ember hover:text-charcoal"
                aria-label="Instagram"
              >
                <Camera className="size-4" />
              </a>
              <a
                href={restaurantInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-9 items-center justify-center rounded-full bg-white/5 text-cream/70 transition-colors hover:bg-ember hover:text-charcoal"
                aria-label="Facebook"
              >
                <Users className="size-4" />
              </a>
            </div>
            <nav className="mt-6 flex flex-col gap-1.5 text-sm text-cream/60">
              <Link href="/about" className="hover:text-cream">About</Link>
              <Link href="/menu" className="hover:text-cream">Menu</Link>
              <Link href="/reservation" className="hover:text-cream">Reservation</Link>
              <Link href="/contact" className="hover:text-cream">Contact</Link>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-cream/40">
          © {restaurantInfo.nameCn} {restaurantInfo.nameEn}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
