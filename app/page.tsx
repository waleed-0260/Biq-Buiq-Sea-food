import type { Metadata } from "next";
import { HomeContent } from "@/components/home/HomeContent";

export const metadata: Metadata = {
  title: "老爸子 BiuBiuQ Seafood | Outdoor Charcoal Seafood BBQ, Cheras",
  description:
    "Hidden gem outdoor charcoal seafood BBQ in Taman Mutiara Barat, Cheras. Fresh grilled prawns, sotong, stingray and more. Open 5PM-10PM, closed Thursdays. Non-halal. Book via WhatsApp.",
};

export default function Home() {
  return <HomeContent />;
}
