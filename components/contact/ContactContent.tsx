"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Camera,
  Users,
  Armchair,
  Baby,
  ExternalLink,
} from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ClosedThursdayBanner } from "@/components/ui/ClosedThursdayBanner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  restaurantInfo,
  hoursByDay,
  whatsappUrl,
  defaultBookingMessage,
} from "@/lib/data/info";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function ContactContent() {
  return (
    <>
      <ClosedThursdayBanner />

      <section className="ember-glow bg-charcoal px-4 py-14 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <h1 className="font-heading text-4xl text-cream sm:text-5xl">Contact &amp; Location</h1>
          <p className="mt-3 text-cream/60">{restaurantInfo.address}</p>
        </motion.div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <a
              href={restaurantInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block"
            >
              <PlaceholderImage variant="dark" className="aspect-[4/3] w-full rounded-2xl" />
              <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-charcoal/90 px-3 py-1.5 text-xs font-medium text-cream">
                Open in Google Maps <ExternalLink className="size-3" />
              </span>
            </a>

            <div className="flex flex-col gap-1 rounded-xl border border-white/10 bg-charcoal-light p-5">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-seafoam" />
                <span className="text-sm text-cream/80">{restaurantInfo.address}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-seafoam" />
                <a href={restaurantInfo.phoneHref} className="text-sm text-cream/80 hover:text-cream">
                  {restaurantInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                nativeButton={false}
                render={<a href={restaurantInfo.phoneHref} />}
                variant="outline"
                className="flex-1 border-cream/20 text-cream hover:bg-white/10"
              >
                <Phone data-icon="inline-start" />
                Call Us
              </Button>
              <Button
                nativeButton={false}
                render={
                  <a href={whatsappUrl(defaultBookingMessage)} target="_blank" rel="noopener noreferrer" />
                }
                className="flex-1 bg-[#25D366] text-charcoal hover:bg-[#1ebe57]"
              >
                <MessageCircle data-icon="inline-start" />
                WhatsApp
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2 rounded-2xl border border-glow/30 bg-glow/5 p-6">
              <div className="flex items-center gap-2">
                <Navigation className="size-5 text-glow" />
                <h2 className="font-heading text-lg text-cream">How to Find Us</h2>
              </div>
              <p className="text-sm text-cream/70">
                We&apos;re tucked away in a residential area — Google Maps can be tricky. Use{" "}
                <span className="font-semibold text-cream">Waze</span> and search:
              </p>
              <p className="rounded-lg bg-charcoal/60 px-3 py-2 font-heading text-base text-glow">
                {restaurantInfo.wazeSearchTerm}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-charcoal-light p-6">
              <h2 className="font-heading text-lg text-cream">Hours</h2>
              <table className="mt-3 w-full text-sm">
                <tbody>
                  {hoursByDay.map((d) => (
                    <tr key={d.day} className="border-b border-white/5 last:border-0">
                      <td className="py-2 text-cream/60">{d.day}</td>
                      <td
                        className={cn(
                          "py-2 text-right font-medium",
                          d.closed ? "text-red-400" : "text-cream"
                        )}
                      >
                        {d.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-charcoal-light px-4 py-3 text-sm text-cream/70">
                <Armchair className="size-4 text-seafoam" />
                Outdoor Seating
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-charcoal-light px-4 py-3 text-sm text-cream/70">
                <Baby className="size-4 text-seafoam" />
                High Chairs Available
              </div>
            </div>

            <div className="rounded-xl bg-white/5 px-4 py-3 text-center text-sm font-medium text-cream/70">
              Non-Halal
            </div>

            <div className="flex gap-3">
              <a
                href={restaurantInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-charcoal-light py-3 text-sm text-cream/70 hover:text-cream"
              >
                <Camera className="size-4" /> Instagram
              </a>
              <a
                href={restaurantInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-charcoal-light py-3 text-sm text-cream/70 hover:text-cream"
              >
                <Users className="size-4" /> Facebook
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
