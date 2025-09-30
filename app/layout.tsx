import type { Metadata } from "next";
import { Indie_Flower, Amatic_SC } from "next/font/google";
import "./globals.css";

const indieFlower = Indie_Flower({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-indie-flower",
});

const amaticSC = Amatic_SC({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-amatic-sc",
});

export const metadata: Metadata = {
  title: "Surprise for Tota",
  // keep metadata viewport if you want, but also add a real meta tag in <head> below
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Explicit meta tag — more reliable across browsers */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
        <meta name="HandheldFriendly" content="true" />
      </head>
      <body className={`${indieFlower.variable} ${amaticSC.variable}`}>
        {children}
      </body>
    </html>
  );
}
