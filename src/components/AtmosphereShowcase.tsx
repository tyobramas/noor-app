"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";

const PHASES = [
  {
    id: "subuh",
    label: "Subuh",
    window: "04:18 — 05:38 WIB",
    arabic: "الفَجْر",
    headline: "Fajar Shadiq & Peringatan Sahur",
    caption:
      "Langit fajar biru tua keemasan mengawali hari dengan pengingat Imsak, Subuh, serta Al-Ma'tsurat Pagi.",
    gradient:
      "linear-gradient(135deg, #102542 0%, #1E3A5F 56%, #B8864D 100%)",
    nextPrayer: "Terbit",
    countdown: "01:14:20",
    progress: 0.18,
    icon: Sunrise,
  },
  {
    id: "dzuhur",
    label: "Dzuhur",
    window: "11:52 — 15:11 WIB",
    arabic: "الظُّهْر",
    headline: "Terang Siang di Tengah Aktivitas",
    caption:
      "Gradien Zamrud cerah bernuansa sejuk membantu Anda berhenti sejenak menunaikan kewajiban Dzuhur.",
    gradient:
      "linear-gradient(135deg, #0D3B2E 0%, #145A46 56%, #C59B40 100%)",
    nextPrayer: "Ashar",
    countdown: "02:38:45",
    progress: 0.44,
    icon: Sun,
  },
  {
    id: "ashar",
    label: "Ashar",
    window: "15:12 — 17:58 WIB",
    arabic: "العَصْر",
    headline: "Teduh Sore Menjelang Petang",
    caption:
      "Nuansa kuning keemasan hangat menemani transisi sore hingga pengingat Al-Ma'tsurat Petang.",
    gradient:
      "linear-gradient(135deg, #1C3D34 0%, #5F5432 56%, #D49B42 100%)",
    nextPrayer: "Maghrib",
    countdown: "01:42:10",
    progress: 0.64,
    icon: Sun,
  },
  {
    id: "maghrib",
    label: "Maghrib",
    window: "17:59 — 19:11 WIB",
    arabic: "المَغْرِب",
    headline: "Senja Berbuka & Ketepatan Adzan",
    caption:
      "Langit senja tembaga-lembayung menjadi penanda waktu berbuka puasa dan adzan Maghrib tepat waktu.",
    gradient:
      "linear-gradient(135deg, #2D1B2E 0%, #6D323A 56%, #D98A4E 100%)",
    nextPrayer: "Isya",
    countdown: "00:54:12",
    progress: 0.8,
    icon: Sunset,
  },
  {
    id: "isya",
    label: "Isya",
    window: "19:12 — 23:59 WIB",
    arabic: "العِشَاء",
    headline: "Malam Tenang untuk Tilawah Mushaf",
    caption:
      "Dominasi Zamrud malam yang ramah mata, cocok untuk melanjutkan target khatam harian dan surat Al-Mulk.",
    gradient:
      "linear-gradient(135deg, #081C15 0%, #0D2C22 56%, #1B4332 100%)",
    nextPrayer: "Tahajud",
    countdown: "03:45:00",
    progress: 0.9,
    icon: Moon,
  },
  {
    id: "tahajud",
    label: "Tahajud",
    window: "00:00 — 04:17 WIB",
    arabic: "التَّهَجُّد",
    headline: "Keheningan Sepertiga Malam Terakhir",
    caption:
      "Palet malam paling hening untuk qiyamul lail, munajat 10 malam terakhir Ramadhan, dan persiapan Sahur.",
    gradient:
      "linear-gradient(135deg, #040E0B 0%, #091E18 56%, #16362B 100%)",
    nextPrayer: "Subuh",
    countdown: "01:28:15",
    progress: 0.06,
    icon: Moon,
  },
];

export function AtmosphereShowcase() {
  const [activeIndex, setActiveIndex] = useState(1);
  const current = PHASES[activeIndex];
  const Icon = current.icon;

  return (
    <section
      id="atmosfer"
      className="relative mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Atmosfer Dinamis &amp; Widget Layar Utama
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#081C15]">
            Berubah Mengikuti <span className="italic">Langit Waktu Sholat</span>
          </h2>
        </div>
        <p className="max-w-md text-sm sm:text-base text-[#515C56] leading-relaxed">
          Baik di dalam aplikasi (termasuk <strong>Mode Gelap Kiswah</strong>{" "}
          yang teduh di mata) maupun pada Widget Layar Utama Android (4×2 Jadwal
          5 Waktu &amp; 2×2 Hijriah dengan fase bulan realistis), Noor Qalam
          menyesuaikan suasana secara otomatis mengikuti 6 fase waktu nyata.
        </p>
      </div>

      {/* Interactive Phase Switcher */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PHASES.map((phase, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                isActive
                  ? "text-[#081C15]"
                  : "text-[#515C56] hover:text-[#081C15] bg-[#EFEAE0]/90 border border-[#C59B40]/20"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="phase-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[#DFC07A] to-[#C59B40] shadow-[inset_0_1px_0_rgba(255,248,225,0.6),0_8px_18px_-6px_rgba(197,155,64,0.5)]"
                />
              )}
              <span className="relative z-10">{phase.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Elevated Atmospheric Preview Card + Widget Mockup */}
      <motion.div
        animate={{ background: current.gradient }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[28px] border border-[#DFC07A]/35 p-7 sm:p-10 text-[#F7F4EC] [box-shadow:inset_0_1px_0_rgba(255,236,188,0.28),0_35px_80px_-20px_rgba(8,28,21,0.45)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#DFC07A]">
                  <Icon className="w-4 h-4" />
                  <span>{current.window}</span>
                  <span>•</span>
                  <span className="font-arabic text-base tracking-normal">
                    {current.arabic}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-tight">
                  {current.headline}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm sm:text-base text-[#F7F4EC]/82 leading-relaxed">
                  {current.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D Elevated Android Home Widget Replica */}
          <div className="lg:col-span-5 [perspective:1000px]">
            <motion.div
              whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="rounded-3xl border border-white/25 bg-black/32 backdrop-blur-xl p-5 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.22),0_28px_55px_-12px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-center justify-between text-xs text-white/78">
                <span>Jakarta Pusat • Metode Kemenag</span>
                <span className="font-semibold text-[#DFC07A]">
                  Menuju {current.nextPrayer}
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between">
                <div className="font-serif text-3xl font-semibold tracking-tight text-white">
                  {current.countdown}
                </div>
                <span className="text-[11px] uppercase tracking-wider text-white/68">
                  Fase {current.label}
                </span>
              </div>

              {/* Solar Timeline Nodes */}
              <div className="mt-5">
                <div className="relative h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <motion.div
                    animate={{ width: `${current.progress * 100}%` }}
                    transition={{ type: "spring", stiffness: 220, damping: 28 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#C59B40] to-[#FFE29A]"
                  />
                </div>
                <div className="mt-3 grid grid-cols-6 text-[10px] text-white/72 text-center">
                  {PHASES.map((p, idx) => (
                    <span
                      key={p.id}
                      className={
                        idx === activeIndex ? "font-semibold text-[#DFC07A]" : ""
                      }
                    >
                      {p.label}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
