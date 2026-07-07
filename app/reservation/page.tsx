import type { Metadata } from "next";
import { ReservationContent } from "@/components/reservation/ReservationContent";

export const metadata: Metadata = {
  title: "Reservation | 老爸子 BiuBiuQ Seafood",
  description:
    "Book your table at Laobazi BiuBiuQ Seafood via WhatsApp or inquiry form. Open 5PM-10PM, Fri to Wed. Closed every Thursday.",
};

export default function ReservationPage() {
  return <ReservationContent />;
}
