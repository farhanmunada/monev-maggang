"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import ThreeBentoObject from "@/components/ui/ThreeBentoObject";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!username.trim() || !password.trim()) {
      setErrorMsg("Username dan password wajib diisi");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.error || "Username atau password salah";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      toast.success("Berhasil masuk");
      router.replace("/");
      router.refresh();
    } catch {
      setErrorMsg("Gagal terhubung ke server");
      toast.error("Gagal memproses login");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center py-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Bento Hero Card */}
        <section className="lg:col-span-6 relative bg-[#0057FF] rounded-3xl p-6 sm:p-9 text-white flex flex-col justify-between gap-6 overflow-visible shadow-[0_18px_42px_rgba(0,87,255,0.26)]">
          <div className="space-y-5 relative z-10 pr-24 sm:pr-40 lg:pr-44">
            <div className="inline-flex items-center gap-3 bg-white/15 px-3.5 py-2 rounded-2xl w-fit">
              <div className="w-8 h-8 rounded-xl bg-white overflow-hidden flex items-center justify-center shrink-0">
                <Image
                  src="/favicon_io/android-chrome-192x192.png"
                  alt="WorkTrack Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-semibold text-[15px] tracking-tight text-white">
                WorkTrack
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-tight text-white">
                Jurnal &amp; Presensi Kerja Harian
              </h1>
              <p className="mt-2.5 text-sm text-white/85 leading-relaxed max-w-md">
                Catat aktivitas kerja harian, pantau rekap kalender presensi, kelola papan tugas, dan simpan catatan teknis.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2.5 flex-wrap pt-1">
            <span className="inline-flex items-center px-3 py-1 rounded-xl bg-[#2BFF75] text-[#09090b] text-xs font-semibold">
              Jurnal Harian
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-xl bg-[#09090b] text-white text-xs font-semibold">
              Presensi &amp; Kanban
            </span>
          </div>

          {/* Overlapping Soft-Clay 3D Asset */}
          <div className="block absolute -right-2 -top-6 sm:top-auto sm:-bottom-6 sm:-right-4 lg:-right-9 lg:bottom-5 z-20 pointer-events-none -rotate-[4deg]">
            <ThreeBentoObject variant="login" className="w-28 h-28 sm:w-44 sm:h-44 lg:w-52 lg:h-52" />
          </div>
        </section>

        {/* Right Bento Login Card */}
        <section className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-9 shadow-[0_14px_40px_rgba(9,9,11,0.08)] flex flex-col justify-center">
          <div className="flex items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-[#09090b] tracking-tight">
                Masuk
              </h2>
              <p className="text-xs text-[#71717a] mt-1">
                Masukkan username dan password untuk melanjutkan
              </p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-[#2BFF75] text-[#09090b] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" strokeWidth={2} />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-username"
                className="block text-xs font-semibold text-[#09090b] mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <User
                  className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2"
                  strokeWidth={1.75}
                />
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-2xl bg-white shadow-[0_2px_12px_rgba(9,9,11,0.06)] text-sm text-[#09090b] placeholder:text-[#a1a1aa] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#09090b] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2"
                  strokeWidth={1.75}
                />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 pl-10 pr-11 rounded-2xl bg-white shadow-[0_2px_12px_rgba(9,9,11,0.06)] text-sm text-[#09090b] placeholder:text-[#a1a1aa] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#71717a] hover:text-[#0057FF] rounded-xl cursor-pointer transition-colors duration-150"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-2xl bg-[#fff1f2] text-[#e11d48] text-xs font-medium"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-2xl bg-[#0057FF] hover:bg-[#0046d5] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(0,87,255,0.28)] flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98] disabled:opacity-60 cursor-pointer mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>Masuk</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </>
              )}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
