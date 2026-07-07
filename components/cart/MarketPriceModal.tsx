"use client";

import { Flame } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/lib/data/menu";

interface MarketPriceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: MenuItem;
  onConfirm: () => void;
}

export function MarketPriceModal({
  open,
  onOpenChange,
  item,
  onConfirm,
}: MarketPriceModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border border-white/10 bg-charcoal-light text-cream">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-heading text-cream">
            <Flame className="size-5 text-ember" />
            {item.name}
          </DialogTitle>
          <DialogDescription className="text-cream/60">
            This item is priced by market rate and size. Our team will confirm
            pricing on the day.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="!bg-transparent border-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            className="bg-ember text-charcoal hover:bg-glow"
            onClick={onConfirm}
          >
            <Flame data-icon="inline-start" />
            Add to Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
