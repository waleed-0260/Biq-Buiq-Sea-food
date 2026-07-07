"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Minus, Plus, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import {
  useCartStore,
  cartSubtotal,
  cartHasMarketPriceItems,
} from "@/lib/store/cartStore";

export function CartSidebar() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const openCart = useCartStore((s) => s.openCart);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const notes = useCartStore((s) => s.notes);
  const setNotes = useCartStore((s) => s.setNotes);

  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const subtotal = cartSubtotal(items);
  const hasMarketPrice = cartHasMarketPriceItems(items);
  const hasGrilledItems = items.some((i) => i.isGrilled);

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(o) => (o ? openCart() : closeCart())}>
        <SheetContent className="flex w-full flex-col border-white/10 bg-charcoal sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="font-heading text-xl text-cream">Your Order</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                <Flame className="size-10 text-ember" />
                <p className="text-cream/60">Nothing on the grill yet! Start adding 🔥</p>
              </div>
            ) : (
              <ul className="flex flex-col gap-3">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex gap-3 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-2.5"
                    >
                      <PlaceholderImage
                        variant="dark"
                        className="size-16 shrink-0 rounded-md"
                        iconClassName="size-5"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-cream">{item.name}</span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-cream/40 hover:text-red-400"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        <span className="text-xs text-cream/50">
                          {item.isMarketPrice ? "Market Price" : `RM ${item.price?.toFixed(2)}`}
                        </span>
                        <div className="mt-1 flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="flex size-6 items-center justify-center rounded-full bg-white/10 text-cream hover:bg-white/20"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-4 text-center text-sm text-cream">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="flex size-6 items-center justify-center rounded-full bg-ember text-charcoal hover:bg-glow"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            {hasGrilledItems && (
              <div className="mt-4 rounded-lg bg-ember/10 px-3 py-2 text-xs text-glow">
                BBQ items: please allow 15–20 min grill time.
              </div>
            )}

            {items.length > 0 && (
              <div className="mt-4 flex flex-col gap-1">
                <label className="text-xs font-medium text-cream/60">Special Instructions</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Anything the grill should know?"
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm text-cream outline-none placeholder:text-cream/30 focus-visible:border-ember"
                />
              </div>
            )}
          </div>

          {items.length > 0 && (
            <SheetFooter className="border-t border-white/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-cream/60">Subtotal</span>
                <span className="font-semibold text-cream">
                  RM {subtotal.toFixed(2)}
                  {hasMarketPrice && <span className="text-cream/40 text-xs"> + market items</span>}
                </span>
              </div>
              <Button
                className="w-full bg-ember text-charcoal hover:bg-glow"
                onClick={() => setCheckoutOpen(true)}
              >
                Place Order
              </Button>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>
      <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}
