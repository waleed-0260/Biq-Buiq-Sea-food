"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Flame, Fish, Moon, Star, Navigation, Compass } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ClosedThursdayBanner } from "@/components/ui/ClosedThursdayBanner";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { SignatureCarousel } from "@/components/home/SignatureCarousel";
import { CountUpStat } from "@/components/home/CountUpStat";
import { signatureItems } from "@/lib/data/menu";
import { restaurantInfo, whatsappUrl, defaultBookingMessage } from "@/lib/data/info";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function HomeContent() {
  return (
    <>
      <section className="ember-glow bg-grain relative flex min-h-[70vh] flex-col items-center justify-center gap-8 overflow-hidden bg-charcoal px-4 py-24 text-center sm:px-6">
        <div className="relative z-10 flex max-w-3xl flex-col items-center gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl leading-tight tracking-wide text-cream sm:text-6xl"
          >
            老爸子 — <span className="text-flame-gradient">Old Dad Knows How to Grill.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-xl text-base text-cream/70 sm:text-lg"
          >
            Outdoor Seafood BBQ · Taman Mutiara Barat, Cheras · Opens 5 PM Daily (Closed Thu)
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              nativeButton={false}
              render={
                <a href={whatsappUrl(defaultBookingMessage)} target="_blank" rel="noopener noreferrer" />
              }
              className="bg-ember text-charcoal hover:bg-glow"
            >
              <MessageCircle data-icon="inline-start" />
              WhatsApp to Book
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/menu" />}
              className="border-cream/20 text-cream hover:bg-white/10"
            >
              See the Menu
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 w-full max-w-5xl"
        >
          <PlaceholderImage variant="dark" className="h-[45vh] w-full rounded-2xl" />
        </motion.div>
      </section>

      <ClosedThursdayBanner />

      <section className="border-b border-white/10 bg-charcoal-light px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center sm:grid-cols-5">
          {[
            { label: "Rating", node: <CountUpStat value={4.1} decimals={1} suffix="★" /> },
            { label: "Daily", node: "5PM–10PM" },
            { label: "Kitchen", node: "Non-Halal" },
            { label: "Dining", node: "Outdoor BBQ" },
            { label: "Cooking", node: "Charcoal Grilled" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col gap-1"
            >
              <span className="font-heading text-2xl text-ember sm:text-3xl">{stat.node}</span>
              <span className="text-xs uppercase tracking-wide text-cream/50">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          {[
            {
              icon: Flame,
              title: "Charcoal Grilled Seafood",
              desc: "Every dish kissed by real charcoal smoke, cooked to order on the open grill.",
            },
            {
              icon: Fish,
              title: "Fresh Daily Catch",
              desc: "Prawns, sotong, stingray, and shellfish sourced fresh, not frozen.",
            },
            {
              icon: Moon,
              title: "Outdoor Night Dining",
              desc: "Plastic chairs, night air, and good company — no pretension, just good food.",
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-charcoal-light p-8 text-center"
            >
              <f.icon className="size-9 text-ember" />
              <h3 className="font-heading text-lg text-cream">{f.title}</h3>
              <p className="text-sm text-cream/60">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-end justify-between"
          >
            <div>
              <h2 className="font-heading text-3xl text-cream">Signature Items</h2>
              <p className="mt-1 text-sm text-cream/50">Drag to explore — straight off Old Dad&apos;s grill.</p>
            </div>
          </motion.div>
          <SignatureCarousel>
            {signatureItems.map((item) => (
              <MenuItemCard key={item.id} item={item} hero className="w-72 shrink-0" />
            ))}
          </SignatureCarousel>
        </div>
      </section>

      <section className="bg-charcoal-light px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <PlaceholderImage variant="dark" className="aspect-[4/3] w-full rounded-2xl" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl text-cream">The Laobazi Experience</h2>
            <p className="mt-4 text-cream/70">
              Pull up a plastic chair, feel the charcoal heat, smell the sambal — Old Dad&apos;s got
              dinner sorted. No air conditioning, no fine dining plating, no pretension. Just fresh
              seafood, real fire, and a table full of friends under the night sky.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
          {[
            { icon: Star, text: `${restaurantInfo.rating}★ on Google (${restaurantInfo.reviewCount} reviews)` },
            { icon: Compass, text: "Hidden Gem per KL Foodie TikTok" },
            { icon: Flame, text: "9K+ Facebook likes" },
          ].map((s) => (
            <motion.div
              key={s.text}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-charcoal-light p-5 text-center"
            >
              <s.icon className="size-5 shrink-0 text-seafoam" />
              <span className="text-sm text-cream/80">{s.text}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="ember-glow bg-charcoal px-4 py-20 text-center sm:px-6">
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4">
          <h2 className="font-heading text-3xl text-cream sm:text-4xl">Book Your Table Tonight</h2>
          <p className="text-cream/60">5:00 PM – 10:00 PM · Closed every Thursday</p>
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a href={whatsappUrl(defaultBookingMessage)} target="_blank" rel="noopener noreferrer" />
            }
            className="bg-[#25D366] text-charcoal hover:bg-[#1ebe57]"
          >
            <MessageCircle data-icon="inline-start" />
            WhatsApp to Book
          </Button>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-3 rounded-2xl border border-white/10 bg-charcoal-light p-8 text-center"
        >
          <Navigation className="size-7 text-glow" />
          <h3 className="font-heading text-xl text-cream">We&apos;re a Bit Hidden — Use Waze!</h3>
          <p className="text-sm text-cream/60">
            Search: <span className="text-cream">{restaurantInfo.wazeSearchTerm}</span>
          </p>
          <Link href="/contact" className="text-sm font-medium text-ember hover:text-glow">
            Get Directions →
          </Link>
        </motion.div>
      </section>
    </>
  );
}
