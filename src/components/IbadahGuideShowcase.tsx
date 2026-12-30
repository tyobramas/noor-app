"use client";

import { motion } from "framer-motion";
import { BookOpenCheck, Layers, ScrollText } from "lucide-react";
import { assetPath } from "@/lib/asset";

const GUIDE_SCREENS = [
  {
    src: "/assets/ss_guide_1.jpg",
    alt: "Tampilan panduan dan tutorial ibadah berilustrasi di Noor Qalam",
  },
  {
    src: "/assets/ss_guide_2.jpg",
    alt: "Tampilan langkah demi langkah panduan ibadah di Noor Qalam",
  },
  {
    src: "/assets/ss_guide_3.jpg",
    alt: "Tampilan urutan praktik ibadah beserta rujukan dalil di Noor Qalam",
  },
  {
    src: "/assets/ss_guide_4.jpg",
    alt: "Tampilan tutorial ibadah lengkap dengan ilustrasi dan bacaan di Noor Qalam",
  },
];

const GENERAL_HIGHLIGHTS = [
  {
    icon: Layers,
    title: "Urutan Langkah Terstruktur",
    detail:
      "Materi disusun bertahap dengan penanda progres agar mudah diikuti dari awal hingga akhir.",
  },
  {
    icon: BookOpenCheck,
    title: "Ilustrasi & Bacaan Lengkap",
    detail:
      "Teks Arab, latin, terjemahan, serta pengaturan ukuran huruf tersedia langsung di tiap langkah.",
  },
  {
    icon: ScrollText,
    title: "Dilengkapi Rujukan Dalil",
    detail:
      "Setiap panduan menyertakan sumber rujukan agar lebih tenang digunakan untuk belajar sehari-hari.",
  },
];

export function IbadahGuideShowcase() {
  return (
    <section
      id="panduan"
      className="relative overflow-hidden bg-[#05140E] py-14 sm:py-20 text-[#F7F4EC]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_52%_at_50%_42%,rgba(197,155,64,0.13)_0%,rgba(5,20,14,0.68)_65%,rgba(5,20,14,0.96)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* General Section Header (no per-image breakdown) */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
            Panduan &amp; Tutorial Ibadah
          </span>
          <h2 className="mt-2.5 font-serif text-3xl sm:text-5xl font-medium leading-tight">
            Langkah Ibadah yang Runtut,{" "}
            <span className="italic text-[#DFC07A]">
              Jelas dengan Ilustrasi.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F7F4EC]/78 leading-relaxed">
            Panduan beribadah bertahap dengan ilustrasi tenang, bacaan Arab dan
            latin yang dapat disesuaikan ukurannya, serta rujukan yang jelas —
            praktis untuk pembelajaran harian maupun keluarga secara offline.
          </p>
        </div>

        {/* 4-Phone Staggered Showcase (intentionally captionless) */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-start">
          {GUIDE_SCREENS.map((screen, idx) => (
            <motion.div
              key={screen.src}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group rounded-[26px] sm:rounded-[34px] border-[2.5px] border-[#DFC07A]/55 bg-gradient-to-b from-[#13382B] via-[#04100B] to-[#04100B] p-1.5 sm:p-2 [box-shadow:inset_0_1px_0_rgba(255,240,200,0.42),0_32px_70px_-18px_rgba(0,0,0,0.82)] transition-transform duration-300 hover:-translate-y-2 ${
                idx % 2 === 1 ? "lg:mt-8" : ""
              }`}
            >
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[26px] bg-[#081C15] aspect-[9/19.5]">
                <img
                  src={assetPath(screen.src)}
                  alt={screen.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.09]"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom General Hairline Strip */}
        <div className="mt-12 sm:mt-14 border-t border-[#DFC07A]/20 pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {GENERAL_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C59B40]/18 text-[#DFC07A]">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#F7F4EC]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#F7F4EC]/72">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
