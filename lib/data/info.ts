export const restaurantInfo = {
  nameEn: "Laobazi BiuBiuQ Seafood",
  nameCn: "老爸子海鲜烧烤",
  tagline: "Hidden Gem BBQ Seafood — Straight From the Grill, Into Your Heart",
  address: "32, Jalan Mutiara Barat 5, Taman Mutiara Barat, 56000 Cheras, Kuala Lumpur",
  phoneDisplay: "+60 10-286 1613",
  phoneHref: "tel:+60102861613",
  whatsappNumber: "60102861613",
  rating: 4.1,
  reviewCount: 292,
  instagramHandle: "@biubiuq.seafood",
  instagramUrl: "https://instagram.com/biubiuq.seafood",
  facebookHandle: "biubiuq.seafood",
  facebookUrl: "https://facebook.com/biubiuq.seafood",
  wazeSearchTerm: "老爸子海鲜烧烤 Laobazi Biubiuq Seafood",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Laobazi+BiuBiuQ+Seafood+Taman+Mutiara+Barat+Cheras",
} as const;

export const hoursByDay: { day: string; short: string; hours: string; closed: boolean }[] = [
  { day: "Monday", short: "Mon", hours: "5:00 PM – 10:00 PM", closed: false },
  { day: "Tuesday", short: "Tue", hours: "5:00 PM – 10:00 PM", closed: false },
  { day: "Wednesday", short: "Wed", hours: "5:00 PM – 10:00 PM", closed: false },
  { day: "Thursday", short: "Thu", hours: "CLOSED", closed: true },
  { day: "Friday", short: "Fri", hours: "5:00 PM – 10:00 PM", closed: false },
  { day: "Saturday", short: "Sat", hours: "5:00 PM – 10:00 PM", closed: false },
  { day: "Sunday", short: "Sun", hours: "5:00 PM – 10:00 PM", closed: false },
];

export const whatsappUrl = (message: string) =>
  `https://wa.me/${restaurantInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const defaultBookingMessage =
  "Hi, I'd like to book a table at Laobazi BiuBiuQ Seafood";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
];

export const isThursday = (date: Date) => date.getDay() === 4;

export const bookingTimeSlots: string[] = Array.from({ length: 10 }, (_, i) => {
  const totalMinutes = 17 * 60 + i * 30;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h > 12 ? h - 12 : h;
  return `${h12}:${m.toString().padStart(2, "0")} ${period}`;
});
