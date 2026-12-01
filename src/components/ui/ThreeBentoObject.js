"use client";

import Image from "next/image";

const ASSET_MAP = {
  journal: {
    src: "/3d/journal-v2.png",
    alt: "Ilustrasi 3D Jurnal Kerja",
  },
  rings: {
    src: "/3d/journal-v2.png",
    alt: "Ilustrasi 3D Jurnal Kerja",
  },
  activity: {
    src: "/3d/activity-v2.png",
    alt: "Ilustrasi 3D Jam Aktivitas",
  },
  orbit: {
    src: "/3d/activity-v2.png",
    alt: "Ilustrasi 3D Jam Aktivitas",
  },
  calendar: {
    src: "/3d/calendar-v2.png",
    alt: "Ilustrasi 3D Kalender Presensi",
  },
  kanban: {
    src: "/3d/kanban-v2.png",
    alt: "Ilustrasi 3D Papan Tugas",
  },
  notes: {
    src: "/3d/notes-v2.png",
    alt: "Ilustrasi 3D Catatan Teknis",
  },
  login: {
    src: "/3d/login-v2.png",
    alt: "Ilustrasi 3D Laptop Workspace",
  },
};

/**
 * Curated studio-rendered 3D visual accents (HD transparent PNGs)
 * displayed responsively on both mobile and desktop Bento cards.
 */
export default function ThreeBentoObject({ variant = "journal", className = "" }) {
  const asset = ASSET_MAP[variant] || ASSET_MAP.journal;

  return (
    <div
      aria-hidden="true"
      className={`relative pointer-events-none select-none bento-float ${className}`}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        width={512}
        height={512}
        sizes="(max-width: 640px) 120px, 240px"
        className="w-full h-full object-contain drop-shadow-[0_20px_28px_rgba(15,23,42,0.22)]"
        priority={variant === "journal" || variant === "login"}
      />
    </div>
  );
}
