import type { Metadata } from "next";
import {
  Shippori_Mincho,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const shipporiMincho = Shippori_Mincho({
  variable: "--font-shippori-mincho",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KŌRA JAPANESE KITCHEN — A Taste of Japan. Made for Every Moment.",
  description:
    "KŌRA is a contemporary Japanese dining experience celebrating authentic flavours, carefully crafted dishes and the art of beautiful presentation. Portfolio showcase by Lumer Labs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${shipporiMincho.variable} ${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-[#F8F5EF] text-[#24211F] selection:bg-[#E9B9B8] selection:text-[#24211F]">
        {children}
      </body>
    </html>
  );
}
