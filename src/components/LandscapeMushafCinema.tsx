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

  // Cinematic 3D perspective tilt + shrink + background parallax
  const bgY = useTransform(scrollYProgress, [0, 1], [-35, 35]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const frameScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.84, 1, 0.94]);
  const frameRotateX = useTransform(scrollYProgress, [0, 0.48, 1], [12, 0, -5]);
  const innerImageY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      id="mushaf"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#05140E] py-14 sm:py-20 text-[#F7F4EC]"
    >
      {/* Vaulted Emerald Exhibition PNG Backdrop */}
      <motion.img
        style={{ y: bgY, scale: bgScale }}
        src={assetPath("/assets/cinema-sanctuary-bg.png")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_46%,rgba(197,155,64,0.16)_0%,rgba(5,20,14,0.72)_70%,rgba(5,20,14,0.95)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
            Mode Mushaf Landscape
          </span>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-5xl font-medium leading-tight">
            Mushaf Lebar, <span className="italic text-[#DFC07A]">Lega di Mata</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F7F4EC]/78 leading-relaxed">
            Putar layar ke posisi landscape saat bertadarus untuk bentang tulisan
            Arab yang luas dengan kontrol ukuran huruf instan dan bookmark sekali
            ketuk.
          </p>
        </div>

        {/* 3D Scroll-Linked Scaling Horizontal Bezel */}
        <div className="relative mt-10 sm:mt-12 [perspective:1400px]">
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto max-w-3xl h-10 -mb-6 rounded-full bg-black/80 blur-2xl translate-y-6"
          />
          <motion.div
            style={{ scale: frameScale, rotateX: frameRotateX }}
            className="mx-auto max-w-4xl rounded-[30px] sm:rounded-[40px] border-[3px] border-[#DFC07A]/65 bg-gradient-to-b from-[#163B2D] via-[#04100B] to-[#04100B] p-2.5 sm:p-4 [box-shadow:inset_0_1px_0_rgba(255,240,200,0.48),0_50px_115px_-20px_rgba(0,0,0,0.92)] will-change-transform"
          >
            <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#F7F4EC] aspect-[16/8.2]">
              <motion.img
                style={{ y: innerImageY }}
                src={assetPath("/assets/ss_quran_landscape.jpg")}
                alt="Mode Mushaf Landscape Al-Qur'an di aplikasi Noor Qalam lengkap dengan Tajwid dan pembatas Juz"
                className="h-[112%] w-full object-cover object-center -mt-[4%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.14]"
              />
            </div>
          </motion.div>
        </div>

        {/* 3D Glass Feature Specs Below Bezel */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LANDSCAPE_SPECS.map((spec) => {
            const Icon = spec.icon;
            return (
              <div
                key={spec.title}
                className="rounded-2xl border border-[#DFC07A]/25 bg-[#071B14]/82 backdrop-blur-xl p-5 [box-shadow:inset_0_1px_0_rgba(255,236,188,0.16),0_20px_40px_-16px_rgba(0,0,0,0.65)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C59B40]/18 text-[#DFC07A]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="mt-3.5 font-serif text-xl font-medium text-[#F7F4EC]">
                  {spec.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F7F4EC]/74">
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
