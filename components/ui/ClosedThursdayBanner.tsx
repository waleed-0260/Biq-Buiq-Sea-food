"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function ClosedThursdayBanner({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "flex w-full items-center justify-center gap-2 bg-ember px-4 py-3 text-center",
        className
      )}
    >
      <AlertTriangle className="size-5 shrink-0 text-charcoal" />
      <p className="text-sm font-bold tracking-wide text-charcoal sm:text-base">
        We are CLOSED every Thursday. See you Friday!
      </p>
    </motion.div>
  );
}
