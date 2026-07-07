"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

export function SignatureCarousel({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <motion.div
        drag="x"
        dragConstraints={containerRef}
        dragElastic={0.12}
        className="flex w-max cursor-grab gap-5 px-1 py-2 active:cursor-grabbing"
      >
        {children}
      </motion.div>
    </div>
  );
}
