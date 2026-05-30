import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumen Estates — Modern Homes, Curated.",
  description:
    "Lumen Estates curates an editorial collection of architectural homes, penthouses and estates in the world's most desirable cities.",
  metadataBase: new URL("https://lumen-estates.example.com"),
  openGraph: {
    title: "Lumen Estates — Modern Homes, Curated.",
    description:
      "An editorial collection of architectural homes, penthouses and estates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen overflow-x-hidden bg-cream text-ink antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
