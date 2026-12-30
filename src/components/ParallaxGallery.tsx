"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { assetPath } from "@/lib/asset";

const ROW_TOP = [
  {
    src: "/assets/ss_home_dark.jpg",
    title: "Beranda Mode Gelap Kiswah",
    subtitle: "Tampilan malam teduh & 5 fase waktu",
  },
  {
    src: "/assets/ss_qibla_ar.jpg",
    title: "Kiblat AR & Sajadah 3D",
    subtitle: "Sajadah mengikuti kiblat & aura saat sejajar",
  },
  {
    src: "/assets/ss_asbabun_nuzul.jpg",
    title: "Asbabun Nuzul Resmi LPMQ",
    subtitle: "Sebab turunnya ayat lengkap dengan takhrij",
  },
  {
    src: "/assets/ss_doa_categories.jpg",
    title: "316 Doa dalam 10 Kategori",
    subtitle: "Pencarian cepat & Mode Wirid",
  },
];

const ROW_BOTTOM = [
  {
    src: "/assets/ss_nisa_ai.jpg",
    title: "Asisten Islami NISA AI",
    subtitle: "Tanya-jawab edukatif dengan rujukan Al-Qur'an & Hadits",
  },
  {
    src: "/assets/ss_qibla.jpg",
    title: "Kiblat Peta Satelit",
    subtitle: "Tampilan satelit asli, nama jalan & kompas emas",
  },
  {
    src: "/assets/ss_qibla_route.jpg",
    title: "Rute Menuju Ka'bah",
    subtitle: "Garis arah langsung ke Makkah & kompas mini aktif",
  },
  {
    src: "/assets/ss_home.jpg",
    title: "Beranda Mode Terang",
    subtitle: "Jadwal sholat, Ramadhan Hub & menu utama",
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
      id="galeri"
      ref={galleryRef}
      className="relative overflow-x-clip py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Tangkapan Layar Asli Aplikasi
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#081C15]">
            Antarmuka Nyata, <span className="italic">Tanpa Rekayasa</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[#515C56]">
          Setiap layar di bawah ini adalah tampilan aktual aplikasi Noor Qalam
          yang dirancang konsisten antara estetika mushaf dan kenyamanan digital.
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
              className="group w-[220px] sm:w-[252px] shrink-0 rounded-3xl border border-[#C59B40]/35 bg-[#FBF9F4]/95 p-3.5 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.9),0_24px_50px_-16px_rgba(8,28,21,0.32)] transition-all duration-300 hover:-translate-y-2.5 hover:shadow-[0_32px_65px_-16px_rgba(8,28,21,0.42)]"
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
              className="group w-[220px] sm:w-[252px] shrink-0 rounded-3xl border border-[#C59B40]/35 bg-[#FBF9F4]/95 p-3.5 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.9),0_24px_50px_-16px_rgba(8,28,21,0.32)] transition-all duration-300 hover:-translate-y-2.5 hover:shadow-[0_32px_65px_-16px_rgba(8,28,21,0.42)]"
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
