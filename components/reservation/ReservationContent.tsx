"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, CheckCircle2, Navigation, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ClosedThursdayBanner } from "@/components/ui/ClosedThursdayBanner";
import {
  restaurantInfo,
  whatsappUrl,
  defaultBookingMessage,
  bookingTimeSlots,
  isThursday,
} from "@/lib/data/info";

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export function ReservationContent() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(bookingTimeSlots[0]);
  const [partySize, setPartySize] = useState("2");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleDateChange = (value: string) => {
    if (!value) {
      setDate(value);
      return;
    }
    const [y, m, d] = value.split("-").map(Number);
    const picked = new Date(y, m - 1, d);
    if (isThursday(picked)) {
      toast.error("We're closed every Thursday — please pick another date.");
      return;
    }
    setDate(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date) {
      toast.error("Please fill in your name, phone, and date.");
      return;
    }
    setSubmitted(true);
    toast.success("Booking request sent! We'll confirm via WhatsApp.");
  };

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
          <h1 className="font-heading text-4xl text-cream sm:text-5xl">Reserve a Table</h1>
          <p className="mt-3 text-cream/60">5:00 PM – 10:00 PM · Fri to Wed</p>
        </motion.div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-3 rounded-2xl border border-ember/30 bg-charcoal-light p-8 text-center"
          >
            <MessageCircle className="size-8 text-[#25D366]" />
            <h2 className="font-heading text-xl text-cream">Book via WhatsApp</h2>
            <p className="text-sm text-cream/60">
              The fastest way to lock in your table — Old Dad answers personally.
            </p>
            <Button
              size="lg"
              nativeButton={false}
              render={
                <a href={whatsappUrl(defaultBookingMessage)} target="_blank" rel="noopener noreferrer" />
              }
              className="w-full bg-[#25D366] text-charcoal hover:bg-[#1ebe57]"
            >
              <MessageCircle data-icon="inline-start" />
              WhatsApp to Book
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-md">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs uppercase tracking-wide text-cream/40">Or send an inquiry</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-charcoal-light p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                >
                  <CheckCircle2 className="size-14 text-seafoam" />
                </motion.div>
                <h3 className="font-heading text-xl text-cream">Request Sent!</h3>
                <p className="text-sm text-cream/60">
                  We&apos;ll confirm your table for {partySize} on {date} at {time} via WhatsApp
                  shortly.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-charcoal-light p-6"
              >
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-cream/60">Name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="border-white/10 bg-white/5 text-cream placeholder:text-cream/30"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-cream/60">Phone</label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                    placeholder="012-345 6789"
                    className="border-white/10 bg-white/5 text-cream placeholder:text-cream/30"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-cream/60">Date</label>
                    <Input
                      type="date"
                      value={date}
                      min={todayISO()}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="border-white/10 bg-white/5 text-cream [color-scheme:dark]"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-cream/60">Time</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="h-8 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 text-sm text-cream outline-none focus-visible:border-ember"
                    >
                      {bookingTimeSlots.map((t) => (
                        <option key={t} value={t} className="bg-charcoal-light">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-cream/60">Party Size</label>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                    className="h-8 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 text-sm text-cream outline-none focus-visible:border-ember"
                  >
                    {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n} className="bg-charcoal-light">
                        {n} pax
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-cream/60">Special Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="Occasion, seating preference, allergies..."
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm text-cream outline-none placeholder:text-cream/30 focus-visible:border-ember"
                  />
                </div>
                <div className="flex items-start gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-cream/50">
                  <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-glow" />
                  Thursdays are unavailable and bookings only run 5:00 PM – 9:30 PM.
                </div>
                <Button type="submit" className="w-full bg-ember text-charcoal hover:bg-glow">
                  Send Inquiry
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8 flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-charcoal-light p-5 text-center"
          >
            <Navigation className="size-6 text-glow" />
            <p className="text-sm text-cream/60">
              How to find us: search Waze for{" "}
              <span className="text-cream">{restaurantInfo.wazeSearchTerm}</span>
            </p>
          </motion.div>

          <div className="mt-4 flex flex-col items-center gap-1 text-center text-xs text-cream/40">
            <p>Non-Halal · 5:00 PM – 10:00 PM · Fri to Wed</p>
          </div>
        </div>
      </section>
    </>
  );
}
