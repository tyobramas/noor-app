"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { assetPath } from "@/lib/asset";

interface ChapterTab {
  label: string;
  image: string;
  alt: string;
}

interface Chapter {
  number: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  tabs?: ChapterTab[];
}

const CHAPTERS: Chapter[] = [
  {
    number: "01",
    tag: "Jadwal Sholat, Widget & Mode Kiswah",
    title: "Dashboard 6 Fase, Mode Gelap Kiswah & Ramadhan Hub",
    description:
      "Jadwal sholat resmi Metode Kemenag RI dengan alarm adzan tepat waktu, Mode Gelap Kiswah yang tenang di mata, Ramadhan Hub langsung di Beranda, tampilan nyaman di ponsel maupun tablet, serta pembaruan aplikasi yang praktis.",
    highlights: [
      "Mode Gelap Kiswah & Widget layar utama realistis 4×2 (5 waktu) & 2×2 (Hijriah + fase bulan asli)",
      "Kartu Ramadhan Hub (Khatam, Sahur, Qadha & Fidyah) langsung di Beranda",
      "Pembaruan praktis: unduh di latar belakang sambil tetap memakai Noor Qalam atau lewat Google Play",
    ],
    image: "/assets/ss_home_dark.jpg",
    alt: "Dashboard utama aplikasi Noor Qalam dalam Mode Gelap Kiswah dengan jadwal sholat 5 waktu dan Ramadhan Hub",
    tabs: [
      {
        label: "Mode Kiswah",
        image: "/assets/ss_home_dark.jpg",
        alt: "Dashboard utama aplikasi Noor Qalam dalam Mode Gelap Kiswah",
      },
      {
        label: "Mode Terang",
        image: "/assets/ss_home.jpg",
        alt: "Dashboard utama aplikasi Noor Qalam dalam Mode Terang",
      },
    ],
  },
  {
    number: "02",
    tag: "Mushaf LPMQ & Asbabun Nuzul",
    title: "6.236 Ayat Offline, Asbabun Nuzul & Penanda Khatam",
    description:
      "Mushaf Al-Qur'an standar resmi LPMQ Kemenag RI tersimpan utuh di perangkat. Dilengkapi catatan Asbabun Nuzul pilihan, Mode Per Ayat dan Mode Mushaf dengan sorotan ayat emas, pewarnaan Tajwid, serta target khatam harian.",
    highlights: [
      "114 Surah, 6.236 ayat tervalidasi offline dengan rujukan Asbabun Nuzul pilihan",
      "Mode Mushaf dengan pembatas Juz & nomor ayat tegas",
      "Penanda terakhir baca & target khatam harian fleksibel",
    ],
    image: "/assets/ss_asbabun_nuzul.jpg",
    alt: "Catatan Asbabun Nuzul resmi LPMQ Kemenag RI pada aplikasi Noor Qalam",
    tabs: [
      {
        label: "Asbabun Nuzul",
        image: "/assets/ss_asbabun_nuzul.jpg",
        alt: "Catatan Asbabun Nuzul resmi LPMQ Kemenag RI pada aplikasi Noor Qalam",
      },
      {
        label: "Mode Mushaf",
        image: "/assets/ss_quran_mushaf.jpg",
        alt: "Tampilan Mode Mushaf Al-Qur'an di aplikasi Noor Qalam",
      },
    ],
  },
  {
    number: "03",
    tag: "Satelit, Rute Ka'bah & Mode AR",
    title: "Kiblat 3 Mode: AR, Satelit & Rute Ka'bah",
    description:
      "Temukan arah Kiblat paling nyaman sesuai kondisi Anda: Mode AR dengan sajadah 3D yang ikut menunjuk arah kiblat dan mengunci di lantai, tampilan satelit asli dengan nama jalan sekitar, atau garis arah menuju Ka'bah lengkap dengan kompas mini aktif.",
    highlights: [
      "Mode AR kamera menampilkan sajadah 3D yang berputar mengikuti arah kiblat & berpendar lembut saat sejajar",
      "Tampilan satelit asli & Rute Ka'bah lengkap dengan kompas mini yang selalu aktif",
      "Tetap berfungsi tanpa internet (mode radar) lengkap dengan kalibrasi matahari",
    ],
    image: "/assets/ss_qibla_ar.jpg",
    alt: "Halaman Arah Kiblat mode AR Kamera dengan sajadah 3D berpendar saat sejajar di aplikasi Noor Qalam",
    tabs: [
      {
        label: "AR Kamera",
        image: "/assets/ss_qibla_ar.jpg",
        alt: "Halaman Arah Kiblat mode AR Kamera dengan sajadah 3D berpendar saat sejajar",
      },
      {
        label: "Satelit",
        image: "/assets/ss_qibla.jpg",
        alt: "Halaman Arah Kiblat mode Peta Satelit dengan kompas emas presisi di aplikasi Noor Qalam",
      },
      {
        label: "Rute Ka'bah",
        image: "/assets/ss_qibla_route.jpg",
        alt: "Halaman Arah Kiblat mode Rute Ka'bah menuju Makkah dengan kompas mini aktif",
      },
    ],
  },
  {
    number: "04",
    tag: "Sholat Sunnah, Doa & NISA AI",
    title: "Sholat Sunnah, 316 Doa & NISA AI",
    description:
      "Satu ruang ibadah lengkap berisi 12 panduan Sholat Sunnah, Panduan Sholat Bergambar, 316 doa dalam 10 kategori rapi termasuk Doa Ba'da Sholat ala jamaah masjid, Yasin & Tahlil, Kutubut Tis'ah, hingga NISA AI.",
    highlights: [
      "12 Panduan Sholat Sunnah & Panduan Sholat Bergambar yang mudah diikuti",
      "316 Doa & Dzikir dalam 10 kategori rapi serta Doa Ba'da Sholat lengkap yang bisa diperluas",
      "9 Kitab Hadits Mu'tabar, Yasin & Tahlil, serta NISA AI khusus topik Islami",
    ],
    image: "/assets/ss_doa_categories.jpg",
    alt: "Halaman 10 Kategori Doa & Wirid Pilihan (316 Doa) di aplikasi Noor Qalam",
    tabs: [
      {
        label: "Kategori Doa",
        image: "/assets/ss_doa_categories.jpg",
        alt: "Halaman 10 Kategori Doa & Wirid Pilihan (316 Doa) di aplikasi Noor Qalam",
      },
      {
        label: "Sholat Sunnah",
        image: "/assets/ss_sholat_sunnah.jpg",
        alt: "Daftar 12 panduan Sholat Sunnah lengkap di aplikasi Noor Qalam",
      },
      {
        label: "NISA AI",
        image: "/assets/ss_nisa_ai.jpg",
        alt: "Asisten Islami NISA AI pada aplikasi Noor Qalam dalam Mode Gelap Kiswah",
      },
    ],
  },
];

export function StickyShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSubTab, setSelectedSubTab] = useState<Record<string, number>>(
    {}
  );

  const activeChapter = CHAPTERS[activeIndex];
  const activeTabIdx = selectedSubTab[activeChapter.number] ?? 0;
  const displayedImage =
    activeChapter.tabs?.[activeTabIdx]?.image ?? activeChapter.image;
  const displayedAlt =
    activeChapter.tabs?.[activeTabIdx]?.alt ?? activeChapter.alt;

  function setChapterTab(chapterNumber: string, tabIdx: number) {
    setSelectedSubTab((prev) => ({ ...prev, [chapterNumber]: tabIdx }));
  }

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
            const subIdx = selectedSubTab[chapter.number] ?? 0;
            const mobileImage = chapter.tabs?.[subIdx]?.image ?? chapter.image;
            const mobileAlt = chapter.tabs?.[subIdx]?.alt ?? chapter.alt;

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

                {chapter.tabs && (
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#C59B40]/35 bg-[#EFEAE0]/90 p-1">
                    {chapter.tabs.map((tab, tIdx) => {
                      const isTabActive = subIdx === tIdx;
                      return (
                        <button
                          key={tab.label}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(index);
                            setChapterTab(chapter.number, tIdx);
                          }}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                            isTabActive
                              ? "bg-[#081C15] text-[#DFC07A] shadow-sm"
                              : "text-[#515C56] hover:text-[#081C15]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                )}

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
                        src={assetPath(mobileImage)}
                        alt={mobileAlt}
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
                    key={displayedImage}
                    src={assetPath(displayedImage)}
                    alt={displayedAlt}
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

          {activeChapter.tabs && (
            <div className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-[#C59B40]/45 bg-[#081C15] p-1 shadow-lg">
              {activeChapter.tabs.map((tab, tIdx) => {
                const isTabActive = activeTabIdx === tIdx;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setChapterTab(activeChapter.number, tIdx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isTabActive
                        ? "bg-gradient-to-b from-[#DFC07A] to-[#C59B40] text-[#081C15]"
                        : "text-[#F7F4EC]/75 hover:text-[#DFC07A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}

          <div
            className={`${activeChapter.tabs ? "mt-4" : "mt-9"} flex items-center gap-2`}
          >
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
