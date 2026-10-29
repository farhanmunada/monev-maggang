import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import SpeedLogModal from "@/components/SpeedLogModal";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "WorkTrack - Workspace & Jurnal Magang",
  description: "Platform jurnal kerja harian dan rekap evaluasi magang yang modern, playful, dan intuitif",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className="bg-[#fafbfc] text-slate-800 font-sans antialiased pb-24 md:pb-16 min-h-screen relative selection:bg-indigo-100 selection:text-indigo-800"
        suppressHydrationWarning
      >
        {/* Soft Ambient Colorful Background Orbs */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[480px] bg-gradient-to-tr from-violet-200/35 via-indigo-200/25 to-pink-100/30 blur-3xl rounded-full" />
          <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] bg-gradient-to-br from-sky-200/25 via-emerald-100/20 to-transparent blur-3xl rounded-full" />
          <div className="absolute bottom-10 -left-32 w-[520px] h-[520px] bg-gradient-to-tr from-amber-100/30 via-violet-100/20 to-transparent blur-3xl rounded-full" />
        </div>

        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "14px",
              background: "#1e293b",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 500,
              padding: "10px 18px",
              boxShadow: "0 10px 25px -3px rgba(15, 23, 42, 0.18)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            },
          }}
        />

        {/* Playful Sticky Topbar */}
        <Navbar />

        {/* Main Content Area with Generous Whitespace */}
        <main className="relative z-10 pt-6 md:pt-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          {children}
        </main>

        {/* Global Floating Speed Log Modal */}
        <SpeedLogModal />

        {/* Bottom Floating Navigation for Mobile */}
        <BottomNav />
      </body>
    </html>
  );
}
