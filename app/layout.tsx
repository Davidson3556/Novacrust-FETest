import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});



export const metadata: Metadata = {
  title: "NovaCrust - Crypto Exchange",
  description: "Convert crypto to cash easily with NovaCrust",
  icons: {
    icon: "/icons/NC BlackTrans BG.svg",
    shortcut: "/icons/NC BlackTrans BG.svg",
    apple: "/icons/NC BlackTrans BG.svg",
  },
  openGraph: {
    title: "NovaCrust - Crypto Exchange",
    description: "Convert crypto to cash easily with NovaCrust",
    images: ["/icons/NC BlackTrans BG.svg"],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "NovaCrust - Crypto Exchange",
    description: "Convert crypto to cash easily with NovaCrust",
    images: ["/icons/NC BlackTrans BG.svg"],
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
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${outfit.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
