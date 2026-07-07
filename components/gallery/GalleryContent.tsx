"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { galleryFilters, galleryImages, type GalleryFilter, type GalleryImage } from "@/lib/data/gallery";

const aspectClass: Record<GalleryImage["aspect"], string> = {
  square: "aspect-square",
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
};

export function GalleryContent() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  const filtered =
    filter === "all" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  return (
    <>
      <section className="ember-glow bg-charcoal px-4 py-14 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <h1 className="font-heading text-4xl text-cream sm:text-5xl">Gallery</h1>
          <p className="mt-3 text-cream/60">
            Charcoal smoke, fresh seafood, and nights around the grill.
          </p>
        </motion.div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {galleryFilters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  filter === f.id
                    ? "border-ember bg-ember text-charcoal"
                    : "border-white/10 bg-charcoal-light text-cream/60 hover:text-cream"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="columns-2 gap-3 sm:columns-3 [&>*]:mb-3">
            {filtered.map((img) => (
              <motion.button
                key={img.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelected(img)}
                className={cn(
                  "group relative w-full break-inside-avoid overflow-hidden rounded-lg bg-gray-800",
                  aspectClass[img.aspect]
                )}
              >
                <div className="flex h-full w-full items-center justify-center">
                  <ImageIcon className="size-8 text-gray-600" />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ember/0 via-ember/0 to-transparent p-3 opacity-0 transition-all duration-200 group-hover:bg-ember/20 group-hover:opacity-100">
                  <span className="text-left text-xs font-medium text-cream">{img.caption}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl"
            >
              <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-gray-800">
                <ImageIcon className="size-12 text-gray-600" />
              </div>
              <p className="mt-4 text-center font-heading text-lg text-ember">{selected.caption}</p>
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 flex size-9 items-center justify-center rounded-full bg-charcoal-light text-cream hover:bg-white/10"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
