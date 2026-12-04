import type { Metadata } from "next";
import { Fraunces, Source_Sans_3, Kalam } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = "https://casaliber.com.ar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Casa Liber | Acompañamiento al salir de la cárcel, La Plata",
  description:
    "Asociación civil de La Plata que acompaña a mujeres y a sus hijos e hijas en la salida del encierro. Conocé Casa MAgMA, nuestro dispositivo convivencial, y cómo sumarte.",
  keywords: [
    "Casa Liber",
    "Casa Libertad",
    "Casa MAgMA",
    "reinserción",
    "salida de la cárcel",
    "La Plata",
  ],
  authors: [{ name: "Asociación Civil Casa Libertad" }],
  openGraph: {
    title: "Casa Liber — Todos los vínculos importan",
    description:
      "Acompañamos a mujeres y a sus hijos en la salida del encierro.",
    url: siteUrl,
    siteName: "Casa Liber",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/images/100amigos/og_100amigos.jpg",
        width: 1200,
        height: 630,
        alt: "Casa Liber — Todos los vínculos importan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa Liber — Todos los vínculos importan",
    description:
      "Acompañamos a mujeres y a sus hijos en la salida del encierro.",
    images: ["/images/100amigos/og_100amigos.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${sourceSans.variable} ${kalam.variable} font-sans`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
