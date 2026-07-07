"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCartStore, cartSubtotal, cartHasMarketPriceItems } from "@/lib/store/cartStore";
import { bookingTimeSlots as timeSlots } from "@/lib/data/info";

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  const items = useCartStore((s) => s.items);
  const notes = useCartStore((s) => s.notes);
  const setNotes = useCartStore((s) => s.setNotes);
  const clearCart = useCartStore((s) => s.clearCart);
  const closeCart = useCartStore((s) => s.closeCart);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [partySize, setPartySize] = useState("2");
  const [arrivalTime, setArrivalTime] = useState(timeSlots[0]);
  const [submitted, setSubmitted] = useState(false);

  const subtotal = cartSubtotal(items);
  const hasMarketPrice = cartHasMarketPriceItems(items);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setSubmitted(true);
    toast.success("Order placed! Old Dad's firing up the grill 🔥");
    setTimeout(() => {
      onOpenChange(false);
      closeCart();
      clearCart();
      setSubmitted(false);
      setName("");
      setPhone("");
      setPartySize("2");
      setArrivalTime(timeSlots[0]);
    }, 1800);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border border-white/10 bg-charcoal-light text-cream sm:max-w-md">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
              >
                <CheckCircle2 className="size-14 text-seafoam" />
              </motion.div>
              <h3 className="font-heading text-xl text-cream">Order Placed!</h3>
              <p className="text-sm text-cream/60">
                We&apos;ll see you at {arrivalTime}. Table for {partySize}.
              </p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 font-heading text-cream">
                  <UtensilsCrossed className="size-5 text-ember" />
                  Place Your Order
                </DialogTitle>
                <DialogDescription className="text-cream/60">
                  Dine-in only — this is an outdoor BBQ spot, no delivery.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3 py-2">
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
                    placeholder="012-345 6789"
                    type="tel"
                    className="border-white/10 bg-white/5 text-cream placeholder:text-cream/30"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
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
                    <label className="text-xs font-medium text-cream/60">Arrival Time</label>
                    <select
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="h-8 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 text-sm text-cream outline-none focus-visible:border-ember"
                    >
                      {timeSlots.map((t) => (
                        <option key={t} value={t} className="bg-charcoal-light">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-cream/60">Special Instructions</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Allergies, spice level, seating preference..."
                    rows={2}
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm text-cream outline-none placeholder:text-cream/30 focus-visible:border-ember"
                  />
                </div>

                <div className="mt-1 flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-sm">
                  <span className="text-cream/60">Subtotal</span>
                  <span className="font-semibold text-cream">
                    RM {subtotal.toFixed(2)}
                    {hasMarketPrice && <span className="text-cream/40"> +market items</span>}
                  </span>
                </div>

                <DialogFooter className="mt-2 border-0 !bg-transparent p-0">
                  <Button type="submit" className="w-full bg-ember text-charcoal hover:bg-glow">
                    Confirm Order
                  </Button>
                </DialogFooter>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
