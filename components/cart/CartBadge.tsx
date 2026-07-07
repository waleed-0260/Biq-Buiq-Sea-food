"use client";

import { ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCartStore, cartTotalCount } from "@/lib/store/cartStore";

export function CartBadge() {
  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const count = cartTotalCount(items);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleCart}
      className="relative hover:bg-white/10"
      aria-label="Open cart"
    >
      <ShoppingBag className="text-ember" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-ember text-[10px] font-bold text-charcoal"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
}
