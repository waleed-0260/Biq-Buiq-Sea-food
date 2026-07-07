import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Us | 老爸子 BiuBiuQ Seafood",
  description:
    "The story behind 老爸子 (Old Dad) — an outdoor charcoal seafood BBQ hidden gem in Taman Mutiara Barat, Cheras. Non-halal, closed Thursdays.",
};

export default function AboutPage() {
  return <AboutContent />;
}
