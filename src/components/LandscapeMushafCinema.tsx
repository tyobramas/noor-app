"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BookOpenCheck, Expand, MoveHorizontal, Sparkles } from "lucide-react";
import { assetPath } from "@/lib/asset";

const LANDSCAPE_SPECS = [
  {
    icon: MoveHorizontal,
    title: "Swipe RTL Alami",
    detail:
      "Membuka mushaf dari kanan ke kiri seperti mushaf cetak — geser kiri untuk surah berikutnya, kanan untuk sebelumnya.",
  },
  {
    icon: BookOpenCheck,
    title: "Pembatas Juz & Nomor Tegas",
    detail:
      "Ornamen nomor ayat proporsional serta pembatas antar Juz memudahkan tilawah panjang.",
  },
  {
    icon: Sparkles,
    title: "Pewarnaan Tajwid Tervalidasi",
    detail:
      "Anotasi tajwid aktif secara aman pada teks Uthmani agar tidak pernah meleset saat offline.",
  },
  {
    icon: Expand,
    title: "Kontrol A- / A+ & Rotasi Halus",
    detail:
      "Transisi mulus antara Portrait dan Landscape khusus saat membaca Al-Qur'an.",
  },
];

export function LandscapeMushafCinema() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Cinematic Shrink-In / Expand / Shrink-Out of the Landscape Frame
  const frameScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.84, 1, 0.93]);
  const frameRotateX = useTransform(scrollYProgress, [0, 0.48, 1], [8, 0, -4]);
  const innerImageY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#081C15] py-20 sm:py-28 text-[#F7F4EC]"
    >
      {/* Subtle architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 42%, rgba(197, 155, 64, 0.16) 0%, rgba(8, 28, 21, 0) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
            Mode Mushaf Landscape
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium leading-tight">
            Mushaf Lebar, <span className="italic text-[#DFC07A]">Lega di Mata</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F7F4EC]/75 leading-relaxed">
            Putar layar ke posisi landscape saat bertadarus untuk bentang tulisan
            Arab yang luas dengan kontrol ukuran huruf instan dan bookmark sekali
            ketuk.
          </p>
        </div>

        {/* Scroll-Linked Scaling Horizontal Bezel */}
        <div className="mt-12 sm:mt-16 [perspective:1400px]">
          <motion.div
            style={{ scale: frameScale, rotateX: frameRotateX }}
            className="mx-auto max-w-4xl rounded-[30px] sm:rounded-[40px] border-[3px] border-[#C59B40]/60 bg-[#04100B] p-2.5 sm:p-4 shadow-[0_45px_110px_-20px_rgba(0,0,0,0.85)] will-change-transform"
          >
            <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#F7F4EC] aspect-[16/8.2]">
              <motion.img
                style={{ y: innerImageY }}
                src={assetPath("/assets/ss_quran_landscape.jpg")}
                alt="Mode Mushaf Landscape Al-Qur'an di aplikasi Noor lengkap dengan Tajwid dan pembatas Juz"
                className="h-[112%] w-full object-cover object-center -mt-[4%]"
              />
            </div>
          </motion.div>
        </div>

        {/* Feature Specs Below Bezel */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LANDSCAPE_SPECS.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.title}
                className="rounded-2xl border border-[#C59B40]/20 bg-[#0D2C22]/55 p-5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C59B40]/15 text-[#DFC07A]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#F7F4EC]">
                  {spec.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F7F4EC]/72">
                  {spec.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
