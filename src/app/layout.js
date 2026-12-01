import "./globals.css";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import SpeedLogModal from "@/components/SpeedLogModal";
import { Toaster } from "react-hot-toast";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "WorkTrack — Jurnal & Presensi Kerja",
  description: "Catatan aktivitas kerja harian, presensi kalender, tugas, dan arsip catatan teknis",
  icons: {
    icon: [
      { url: "/favicon_io/favicon.ico" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/favicon_io/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="text-[#09090b] font-sans antialiased pb-24 md:pb-16 min-h-screen relative overflow-x-clip selection:bg-[#2BFF75] selection:text-[#09090b]"
        suppressHydrationWarning
      >
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "14px",
              background: "#0f172a",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 500,
              padding: "10px 16px",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.16)",
              border: "none",
            },
          }}
        />

        <Navbar />

        <main className="relative z-10 pt-6 md:pt-7 px-4 sm:px-6 lg:px-8 w-full max-w-[1440px] mx-auto">
          {children}
        </main>

        <SpeedLogModal />

        <BottomNav />
      </body>
    </html>
  );
}
