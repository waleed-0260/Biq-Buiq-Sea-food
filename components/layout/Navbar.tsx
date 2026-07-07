"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CartBadge } from "@/components/cart/CartBadge";
import { navLinks, whatsappUrl, defaultBookingMessage } from "@/lib/data/info";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-heading text-2xl tracking-wide text-cream">
            老爸子 <span className="text-ember">BiuBiuQ</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-cream/50">
            Seafood BBQ
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm font-medium text-cream/70 transition-colors hover:text-cream",
                  active && "text-cream after:absolute after:-bottom-[21px] after:left-0 after:h-0.5 after:w-full after:bg-ember"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CartBadge />
          <Button
            nativeButton={false}
            render={
              <a
                href={whatsappUrl(defaultBookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="hidden bg-ember text-charcoal hover:bg-glow sm:inline-flex"
          >
            <MessageCircle data-icon="inline-start" />
            WhatsApp Book
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="lg:hidden" />
              }
            >
              <Menu className="text-cream" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent className="border-white/10 bg-charcoal">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl text-cream">
                  老爸子 BiuBiuQ
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-base font-medium text-cream/70 transition-colors hover:bg-white/5 hover:text-cream",
                        active && "bg-white/5 text-ember"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-auto p-4">
                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={whatsappUrl(defaultBookingMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="w-full bg-ember text-charcoal hover:bg-glow"
                >
                  <MessageCircle data-icon="inline-start" />
                  WhatsApp Book
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
