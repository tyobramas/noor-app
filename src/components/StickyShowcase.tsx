"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { assetPath } from "@/lib/asset";

interface Chapter {
  number: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

const CHAPTERS: Chapter[] = [
  {
    number: "01",
    tag: "Presisi Waktu & Widget",
    title: "Dashboard 6 Fase Waktu & Adzan Tepat Waktu",
    description:
      "Jadwal sholat resmi Metode Kemenag RI terhubung langsung dengan alarm presisi perangkat, pengingat Imsak & Sahur di mode Ramadhan, serta pemutar murottal latar belakang di notifikasi.",
    highlights: [
      "Hisab lokal otomatis saat offline",
      "Alarm Sahur & Peringatan Imsak native Android",
      "Widget 4×2 Timeline & 2×2 Solar Arc",
    ],
    image: "/assets/ss_home.jpg",
    alt: "Dashboard utama aplikasi Noor dengan jadwal sholat dan kartu menu",
  },
  {
    number: "02",
    tag: "Mushaf LPMQ Kemenag RI",
    title: "6.236 Ayat Offline & Penanda Khatam Otomatis",
    description:
      "Mushaf Al-Qur'an standar resmi LPMQ Kemenag RI tersimpan utuh dan terkompresi di perangkat. Tersedia Mode Per Ayat dan Mode Mushaf dengan sorotan ayat emas, pewarnaan Tajwid, serta sinkronisasi target khatam harian.",
    highlights: [
      "114 Surah, 6.236 ayat tervalidasi 100% offline",
      "Mode Mushaf dengan pembatas Juz & nomor ayat tegas",
      "Penanda terakhir baca & target khatam harian fleksibel",
    ],
    image: "/assets/ss_quran_mushaf.jpg",
    alt: "Tampilan Mode Mushaf Al-Qur'an di aplikasi Noor",
  },
  {
    number: "03",
    tag: "Kompas & Dzikir Harian",
    title: "Kiblat Offline, Al-Ma'tsurat & Tasbih Tenang",
    description:
      "Arah Kiblat dihitung memakai koordinat tersimpan terakhir bersama sensor magnetometer perangkat sehingga tetap bekerja tanpa internet. Lengkap dengan dzikir Al-Ma'tsurat Pagi-Petang Qubro/Sughro dan Tasbih digital.",
    highlights: [
      "Deteksi presisi sudut Ka'bah tanpa internet",
      "Al-Ma'tsurat Pagi & Petang beserta keutamaannya",
      "Tasbih digital dengan umpan balik haptik lembut",
    ],
    image: "/assets/ss_qibla.jpg",
    alt: "Kompas Kiblat aplikasi Noor dengan indikator arah Ka'bah",
  },
  {
    number: "04",
    tag: "Khazanah Kitab & Ramadhan Hub",
    title: "9 Kitab Hadits, Maulid, Yasin & Kalkulator Syariah",
    description:
      "Satu ruang ibadah lengkap berisi Kutubut Tis'ah (Bukhari hingga Ad-Darimi), Maulid & Mahalul Qiyam, Yasin & Tahlil, kalender Hijriyah dengan hisab lokal, hingga Ramadhan Hub untuk tracking puasa, Qadha, dan Fidyah.",
    highlights: [
      "9 Kitab Hadits Mu'tabar + pencarian cepat",
      "Ramadhan Hub: Puasa, Hutang Qadha, Fidyah & 10 Malam Terakhir",
      "Asisten NISA AI dengan guardrail ketat topik Islami",
    ],
    image: "/assets/ss_maulid.jpg",
    alt: "Tampilan bacaan Maulid & khazanah kitab di aplikasi Noor",
  },
];

export function StickyShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = CHAPTERS[activeIndex];

  return (
    <section
      id="fitur"
      className="relative mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16"
    >
      <div className="max-w-2xl mb-10 sm:mb-12">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
          Arsitektur Ibadah Terpadu
        </span>
        <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-[#081C15]">
          Setiap Fitur Dirancang untuk{" "}
          <span className="italic">Khusyuk Tanpa Gangguan</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Scrolling Editorial Chapters */}
        <div className="lg:col-span-7 flex flex-col gap-8 lg:gap-12 lg:pb-10">
          {CHAPTERS.map((chapter, index) => {
            const isActive = index === activeIndex;

            return (
              <motion.article
                key={chapter.number}
                onViewportEnter={() => setActiveIndex(index)}
                viewport={{ margin: "-40% 0px -40% 0px" }}
                onClick={() => setActiveIndex(index)}
                className={`group cursor-pointer rounded-3xl border p-6 sm:p-7 transition-all duration-500 ${
                  isActive
                    ? "border-[#C59B40]/65 bg-[#FBF9F4]/95 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.9),0_26px_60px_-20px_rgba(8,28,21,0.2)]"
                    : "border-[#C59B40]/20 bg-[#F7F4EC]/80 opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
                    {chapter.tag}
                  </span>
                  <span className="font-serif text-3xl font-semibold text-[#C59B40]">
                    {chapter.number}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#081C15]">
                  {chapter.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#515C56]">
                  {chapter.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#C59B40]/20 pt-4">
                  {chapter.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0D2C22]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C59B40] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Inline Screenshot on Mobile / Tablet */}
                <div className="mt-6 lg:hidden flex justify-center">
                  <div className="w-[235px] rounded-[34px] border-[3px] border-[#C59B40]/55 bg-[#081C15] p-2 shadow-2xl">
                    <div className="overflow-hidden rounded-[26px] aspect-[9/19.5]">
                      <img
                        src={assetPath(chapter.image)}
                        alt={chapter.alt}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Sticky 3D Floating Titanium-Gold Device Showcase */}
        <div
          className="hidden lg:flex lg:col-span-5 sticky top-24 flex-col items-center"
          style={{ perspective: 1200 }}
        >
          <div className="relative">
            {/* Soft 3D plinth floor shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[260px] h-10 rounded-full bg-[#081C15]/35 blur-xl"
            />
            <div
              className="relative rounded-[44px] border-[3px] border-[#DFC07A]/65 bg-gradient-to-b from-[#13382B] to-[#05140F] p-3 [box-shadow:inset_0_1px_0_rgba(255,240,200,0.5),0_45px_95px_-20px_rgba(8,28,21,0.52)] w-[308px]"
              style={{ transform: "rotateY(-6deg) rotateX(2deg)" }}
            >
              <div className="relative overflow-hidden rounded-[33px] bg-[#081C15] aspect-[9/19.5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeChapter.image}
                    src={assetPath(activeChapter.image)}
                    alt={activeChapter.alt}
                    initial={{ opacity: 0, scale: 0.94, rotateY: -10 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 1.03, rotateY: 6 }}
                    transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top will-change-transform"
                  />
                </AnimatePresence>
                {/* Glass rim reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.12]"
                />
              </div>
            </div>
          </div>

          <div className="mt-9 flex items-center gap-2">
            {CHAPTERS.map((chapter, idx) => (
              <button
                key={chapter.number}
                type="button"
                aria-label={`Lihat ${chapter.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 bg-[#C59B40]"
                    : "w-2 bg-[#C59B40]/30 hover:bg-[#C59B40]/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
