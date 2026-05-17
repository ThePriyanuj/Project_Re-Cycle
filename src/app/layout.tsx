import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DashboardProvider } from "@/context/DashboardContext";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Re:Cycle — AEC Circular Economy Platform | MSSC",
  description:
    "The institutional circular economy platform for Assam Engineering College. Seniors donate textbooks, lab gear, and tools — juniors acquire them through a verified loop. A Millennium Fellowship project by MSSC.",
  keywords: [
    "Re:Cycle",
    "AEC",
    "MSSC",
    "circular economy",
    "Assam Engineering College",
    "Millennium Fellowship",
    "sustainability",
    "textbook exchange",
  ],
  authors: [{ name: "Priyanuj Das, MSSC, AEC" }],
  openGraph: {
    title: "Re:Cycle — AEC Circular Economy Platform",
    description:
      "Pass it forward, close the loop. The verified resource exchange platform for Assam Engineering College.",
    siteName: "Re:Cycle",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1F12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-[#080c14] text-slate-100 antialiased">
        <AuthProvider>
          <DashboardProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </DashboardProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
