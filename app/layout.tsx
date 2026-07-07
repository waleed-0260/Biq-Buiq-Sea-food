import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartSidebar } from "@/components/cart/CartSidebar";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const anton = Anton({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "老爸子 BiuBiuQ Seafood | Outdoor Charcoal Seafood BBQ, Cheras KL",
  description:
    "老爸子海鲜烧烤 Laobazi BiuBiuQ Seafood — hidden gem outdoor charcoal seafood BBQ in Taman Mutiara Barat, Cheras. Fresh prawns, sotong, stingray, straight off the grill. Open 5PM-10PM daily, closed Thursdays. Non-halal. WhatsApp booking only.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-cream">
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
          <CartSidebar />
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
