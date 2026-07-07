import type { Metadata } from "next";
import { MenuContent } from "@/components/menu/MenuContent";

export const metadata: Metadata = {
  title: "Menu | 老爸子 BiuBiuQ Seafood",
  description:
    "Charcoal-grilled tiger prawns, sotong, stingray, fresh seafood, vegetables, desserts and drinks. Open 5PM-10PM, Fri to Wed. Closed Thursdays.",
};

export default function MenuPage() {
  return <MenuContent />;
}
