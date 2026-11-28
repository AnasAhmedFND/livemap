
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/Theme/ThemeProvider";

import ServiceWorkerRegister from "./ServiceWorkerRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LiveMap",
  description: "Stay Connected with the People Who Matter Most",
  manifest: "/manifest.json",

  applicationName: "LiveMap",

  appleWebApp: {
    capable: true,
    title: "LiveMap",
    statusBarStyle: "default",
  },

  icons: {
    icon: [
      { url: "/icons/icon-s.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-b.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-s.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ServiceWorkerRegister/>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
