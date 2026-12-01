export default function manifest() {
  return {
    name: "WorkTrack - Monev Kerja Harian",
    short_name: "WorkTrack",
    description: "Aplikasi pencatatan jurnal aktivitas kerja harian dan evaluasi performa.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0057ff",
    icons: [
      {
        src: "/favicon_io/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon_io/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
