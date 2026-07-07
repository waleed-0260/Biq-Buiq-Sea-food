"use client";

import { useState } from "react";
import { Flame } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MarketPriceModal } from "@/components/cart/MarketPriceModal";
import { useCartStore } from "@/lib/store/cartStore";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/lib/data/menu";

interface AddToOrderButtonProps {
  item: MenuItem;
  className?: string;
  size?: "default" | "sm" | "lg";
}

export function AddToOrderButton({ item, className, size = "default" }: AddToOrderButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [marketOpen, setMarketOpen] = useState(false);

  const commitAdd = (isMarketPrice: boolean) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      isMarketPrice,
      isGrilled: item.isGrilled,
    });
    toast.success("Added to the grill! 🔥");
  };

  const handleClick = () => {
    if (item.price === null) {
      setMarketOpen(true);
      return;
    }
    commitAdd(false);
  };

  return (
    <>
      <motion.div whileTap={{ scale: 0.94 }} className="inline-block">
        <Button
          size={size}
          onClick={handleClick}
          className={cn("bg-ember text-charcoal hover:bg-glow", className)}
        >
          <Flame data-icon="inline-start" />
          Add to Order
        </Button>
      </motion.div>
      <MarketPriceModal
        open={marketOpen}
        onOpenChange={setMarketOpen}
        item={item}
        onConfirm={() => {
          commitAdd(true);
          setMarketOpen(false);
        }}
      />
    </>
  );
}
