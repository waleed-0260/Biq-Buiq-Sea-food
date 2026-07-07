"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Flame } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ClosedThursdayBanner } from "@/components/ui/ClosedThursdayBanner";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { menuCategories, menuItems, type MenuCategoryId } from "@/lib/data/menu";

export function MenuContent() {
  const [category, setCategory] = useState<MenuCategoryId>("grilled");

  return (
    <>
      <ClosedThursdayBanner className="sticky top-16 z-30" />

      <section className="ember-glow bg-charcoal px-4 py-14 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 mx-auto max-w-2xl"
        >
          <h1 className="font-heading text-4xl text-cream sm:text-5xl">The Menu</h1>
          <p className="mt-3 flex items-center justify-center gap-2 text-cream/60">
            <Clock className="size-4 text-ember" />
            5:00 PM – 10:00 PM | Fri to Wed
          </p>
        </motion.div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Tabs
            value={category}
            onValueChange={(v) => setCategory(v as MenuCategoryId)}
          >
            <TabsList className="sticky top-[7.5rem] z-20 mx-auto mb-10 h-auto w-full max-w-full flex-wrap justify-center gap-1 bg-charcoal-light p-1.5 sm:w-fit">
              {menuCategories.map((c) => (
                <TabsTrigger
                  key={c.id}
                  value={c.id}
                  className="text-cream/70 data-active:bg-ember data-active:text-charcoal"
                >
                  {c.shortLabel}
                </TabsTrigger>
              ))}
            </TabsList>

            {menuCategories.map((c) => {
              const items = menuItems.filter((item) => item.category === c.id);
              const isGrilledTab = c.id === "grilled";
              return (
                <TabsContent key={c.id} value={c.id} className="outline-none">
                  {isGrilledTab && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mb-8 flex items-center justify-center gap-2 rounded-xl bg-ember/10 px-4 py-3 text-center text-sm text-glow"
                    >
                      <Flame className="size-4 shrink-0" />
                      All BBQ items are charcoal-grilled to order — please allow 15–20 minutes
                      for grilled dishes.
                    </motion.div>
                  )}
                  <div
                    className={
                      isGrilledTab
                        ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                    }
                  >
                    {items.map((item) => (
                      <MenuItemCard key={item.id} item={item} hero={isGrilledTab} />
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>
    </>
  );
}
