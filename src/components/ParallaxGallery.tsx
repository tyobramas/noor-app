"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { assetPath } from "@/lib/asset";

const ROW_TOP = [
  {
    src: "/assets/ss_quran_list.jpg",
    title: "Daftar 114 Surah",
    subtitle: "Pencarian cepat & progres terakhir baca",
  },
  {
    src: "/assets/ss_matsurat.jpg",
    title: "Al-Ma'tsurat Qubro & Sughro",
    subtitle: "Dzikir pagi & petang lengkap",
  },
  {
    src: "/assets/ss_tasbih.jpg",
    title: "Tasbih Digital",
    subtitle: "Fokus dzikir harian bebas iklan",
  },
  {
    src: "/assets/ss_yasin.jpg",
    title: "Yasin & Tahlil",
    subtitle: "Skrip jelas dengan terjemahan terstruktur",
  },
];

const ROW_BOTTOM = [
  {
    src: "/assets/ss_hijri.jpg",
    title: "Kalender Hijriyah",
    subtitle: "Koreksi hilal & pengingat puasa sunnah",
  },
  {
    src: "/assets/ss_qibla.jpg",
    title: "Kompas Kiblat Offline",
    subtitle: "Koordinat presisi menuju Ka'bah",
  },
  {
    src: "/assets/ss_quran_mushaf.jpg",
    title: "Mode Mushaf LPMQ",
    subtitle: "Anotasi Tajwid & sorotan bookmark emas",
  },
  {
    src: "/assets/ss_home.jpg",
    title: "Beranda 6 Fase Langit",
    subtitle: "Atmosfer dinamis dari Subuh ke Tahajud",
  },
];

export function ParallaxGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  // Opposing horizontal tracks driven smoothly by vertical scroll
  const xTop = useTransform(scrollYProgress, [0, 1], [-90, 90]);
  const xBottom = useTransform(scrollYProgress, [0, 1], [90, -90]);

  return (
    <section
      ref={galleryRef}
      className="relative overflow-x-clip bg-[#F7F4EC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Tangkapan Layar Asli Aplikasi
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#081C15]">
            Antarmuka Nyata, <span className="italic">Tanpa Rekayasa</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[#515C56]">
          Setiap layar di bawah ini adalah tampilan aktual aplikasi Noor yang
          dirancang konsisten antara estetika mushaf dan kenyamanan digital.
        </p>
      </div>

      <div className="space-y-6">
        {/* Track 1 */}
        <motion.div
          style={{ x: xTop }}
          className="flex gap-5 px-4 sm:px-8 w-max mx-auto will-change-transform"
        >
          {ROW_TOP.map((card) => (
            <div
              key={card.title}
              className="group w-[220px] sm:w-[250px] shrink-0 rounded-3xl border border-[#C59B40]/25 bg-[#EFEAE0] p-3.5 shadow-[0_14px_35px_-18px_rgba(8,28,21,0.2)] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#081C15] aspect-[9/19]">
                <img
                  src={assetPath(card.src)}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 px-1">
                <div className="font-serif text-lg font-semibold text-[#081C15]">
                  {card.title}
                </div>
                <div className="text-xs text-[#515C56]">{card.subtitle}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Track 2 (Opposite Direction) */}
        <motion.div
          style={{ x: xBottom }}
          className="flex gap-5 px-4 sm:px-8 w-max mx-auto will-change-transform"
        >
          {ROW_BOTTOM.map((card) => (
            <div
              key={card.title}
              className="group w-[220px] sm:w-[250px] shrink-0 rounded-3xl border border-[#C59B40]/25 bg-[#EFEAE0] p-3.5 shadow-[0_14px_35px_-18px_rgba(8,28,21,0.2)] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#081C15] aspect-[9/19]">
                <img
                  src={assetPath(card.src)}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 px-1">
                <div className="font-serif text-lg font-semibold text-[#081C15]">
                  {card.title}
                </div>
                <div className="text-xs text-[#515C56]">{card.subtitle}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
