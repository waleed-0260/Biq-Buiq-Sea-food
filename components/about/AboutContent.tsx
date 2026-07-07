"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, Users2, ArrowRight } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { restaurantInfo, hoursByDay } from "@/lib/data/info";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function AboutContent() {
  return (
    <>
      <section className="ember-glow bg-charcoal px-4 py-20 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <h1 className="font-heading text-4xl text-cream sm:text-5xl">
            About <span className="text-flame-gradient">老爸子</span>
          </h1>
          <p className="mt-4 text-cream/70">
            The story behind Old Dad&apos;s grill, and why we cook the way we do.
          </p>
        </motion.div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 sm:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-2xl text-cream">
              老爸子 — &quot;Old Dad&quot;
            </h2>
            <p className="mt-4 text-cream/70">
              老爸子 (Lǎo Bà Zi) literally means &quot;Old Dad&quot; — a name that carries warmth,
              generosity, and the unpretentious confidence of a father who knows exactly how to
              feed a table full of hungry family and friends. There&apos;s no fine dining plating
              here, no fuss. Just the kind of food a Malaysian dad would proudly grill on a
              weekend night.
            </p>
            <p className="mt-4 text-cream/70">
              And &quot;BiuBiuQ&quot;? It&apos;s a playful, phonetic take on &quot;BBQ&quot; —
              signalling exactly the fun, casual, good-times energy you&apos;ll find at our
              tables. We&apos;re tucked away in the residential streets of Taman Mutiara Barat,
              Cheras — a genuine hidden gem that food bloggers and TikTok food hunters have been
              quietly passing around.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <PlaceholderImage variant="dark" className="aspect-[4/3] w-full rounded-2xl" />
          </motion.div>
        </div>
      </section>

      <section className="bg-charcoal-light px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Flame className="mx-auto size-9 text-ember" />
            <h2 className="mt-3 font-heading text-2xl text-cream sm:text-3xl">
              The Outdoor BBQ Spirit
            </h2>
            <p className="mt-4 text-cream/70">
              There&apos;s a reason outdoor dining hits different. It&apos;s the charcoal smoke
              curling into the night air, the sizzle of prawns hitting the grill, shared plates
              passed hand to hand across a plastic table. No air conditioning. No pretension. Just
              real fire, real seafood, and real company — the way BBQ was always meant to be
              eaten.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-white/10 bg-charcoal-light p-6"
          >
            <h3 className="font-heading text-lg text-cream">Non-Halal</h3>
            <p className="mt-2 text-sm text-cream/60">
              Please note that Laobazi BiuBiuQ Seafood is a non-halal establishment.
            </p>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-white/10 bg-charcoal-light p-6"
          >
            <h3 className="font-heading text-lg text-cream">Closed Every Thursday</h3>
            <p className="mt-2 text-sm text-cream/60">
              Even Old Dad needs a rest day. We&apos;re closed every Thursday so the family (and
              the grill) can recharge — open the other six nights, {hoursByDay[0].hours}.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-charcoal-light px-4 py-16 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center"
        >
          <Users2 className="size-8 text-seafoam" />
          <h2 className="font-heading text-2xl text-cream">Find Us on TikTok &amp; Instagram</h2>
          <p className="text-cream/60">
            Follow along for the latest catches, grilling moments, and hidden-gem discovery clips.
          </p>
          <a
            href={restaurantInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading text-xl text-ember hover:text-glow"
          >
            {restaurantInfo.instagramHandle}
          </a>
        </motion.div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-end justify-between"
          >
            <h2 className="font-heading text-2xl text-cream">A Peek at the Grill</h2>
            <Link href="/gallery" className="flex items-center gap-1 text-sm font-medium text-ember hover:text-glow">
              Full Gallery <ArrowRight className="size-4" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <PlaceholderImage variant="dark" className="aspect-square w-full rounded-lg" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
