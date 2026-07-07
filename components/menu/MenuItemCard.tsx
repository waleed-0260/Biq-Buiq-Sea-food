"use client";

import { motion } from "framer-motion";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { AddToOrderButton } from "@/components/cart/AddToOrderButton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/lib/data/menu";

interface MenuItemCardProps {
  item: MenuItem;
  hero?: boolean;
  className?: string;
}

export function MenuItemCard({ item, hero, className }: MenuItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border bg-charcoal-light transition-colors",
        hero
          ? "border-ember/40 shadow-[0_0_24px_-6px_rgba(244,140,6,0.35)] hover:border-ember"
          : "border-white/10 hover:border-ember/50",
        className
      )}
    >
      <PlaceholderImage
        variant="dark"
        className={cn("aspect-[4/3] w-full", hero && "aspect-[16/10]")}
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className={cn("font-heading tracking-wide text-cream", hero ? "text-xl" : "text-lg")}>
              {item.name}
            </h3>
            {item.nameCn && <p className="text-xs text-cream/40">{item.nameCn}</p>}
          </div>
          <span className="shrink-0 font-heading text-lg text-ember">
            {item.price === null ? "Market" : `RM ${item.price}`}
          </span>
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge key={tag} className="border-0 bg-seafoam/15 text-seafoam">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <p className="flex-1 text-sm text-cream/60">{item.description}</p>

        <AddToOrderButton item={item} className="mt-1 w-full" />
      </div>
    </motion.div>
  );
}
