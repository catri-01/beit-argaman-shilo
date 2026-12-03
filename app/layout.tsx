import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Beit Argaman • Shilo — Maison de Tissus & Matières",
  description:
    "Soies, organzas et étoffes de caractère choisis pièce par pièce. Découvrez la matière brute et son tombé en création.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-[#F6F3EE] text-[#1D1A17] font-sans antialiased selection:bg-[#7A203B] selection:text-[#F6F3EE]">
        {children}
      </body>
    </html>
  );
}