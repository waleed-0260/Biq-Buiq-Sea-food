import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact | 老爸子 BiuBiuQ Seafood",
  description:
    "Find Laobazi BiuBiuQ Seafood at 32, Jalan Mutiara Barat 5, Taman Mutiara Barat, Cheras. Call, WhatsApp, or get directions. Open 5PM-10PM, closed Thursdays.",
};

export default function ContactPage() {
  return <ContactContent />;
}
