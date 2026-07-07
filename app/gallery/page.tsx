import type { Metadata } from "next";
import { GalleryContent } from "@/components/gallery/GalleryContent";

export const metadata: Metadata = {
  title: "Gallery | 老爸子 BiuBiuQ Seafood",
  description:
    "A look at the grill, the fresh catch, and the outdoor night dining atmosphere at Laobazi BiuBiuQ Seafood, Cheras.",
};

export default function GalleryPage() {
  return <GalleryContent />;
}
