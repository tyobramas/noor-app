"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, Smartphone } from "lucide-react";
import { assetPath } from "@/lib/asset";

const PILLARS = [
  {
    code: "01",
    title: "Teks Resmi LPMQ & Asbabun Nuzul",
    body: "114 surah (6.236 ayat) dan rujukan Asbabun Nuzul pilihan yang diperiksa kualitas isinya oleh penyunting konten agar siap dibaca tanpa kuota.",
  },
  {
    code: "02",
    title: "9 Kitab Hadits Kutubut Tis'ah",
    body: "Shahih Al-Bukhari, Shahih Muslim, Abu Dawud, Tirmidzi, An-Nasa'i, Ibnu Majah, Ahmad, Malik, dan Ad-Darimi dalam satu genggaman.",
  },
  {
    code: "03",
    title: "Nyaman Tanpa Akun & Iklan",
    body: "Seluruh penanda baca, catatan Ramadhan, dan pengaturan tersimpan rapi di perangkat Anda. Nyaman dipakai di ponsel maupun tablet, dengan pembaruan aplikasi yang tidak mengganggu ibadah.",
  },
  {
    code: "04",
    title: "NISA AI Khusus Topik Islami",
    body: "Asisten tanya-jawab edukatif khusus topik keislaman disertai rujukan sopan dan pengingat untuk selalu merujuk kepada ulama/ustadz.",
  },
];

export function TrustSection() {
  const sanctuaryRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sanctuaryRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const haloScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);
  const logoY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-14 sm:pb-20">
      {/* 4-Pillar Editorial Grid Separated by Antique Gold Hairlines */}
      <div className="border-t border-b border-[#C59B40]/35 py-10 sm:py-12">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Amanah &amp; Transparansi Konten
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#081C15]">
            Dibangun atas Dasar <span className="italic">Kepercayaan Umat</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#C59B40]/25">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="py-5 md:py-2 md:px-6 first:pl-0 last:pr-0"
            >
              <span className="font-serif text-xl font-semibold text-[#C59B40]">
                {pillar.code}
              </span>
              <h3 className="mt-2.5 font-serif text-2xl font-medium leading-snug text-[#081C15]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#515C56]">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Closing Dark Emerald Sanctuary */}
      <div
        ref={sanctuaryRef}
        className="relative mt-12 overflow-hidden rounded-[32px] border border-[#DFC07A]/35 bg-[#05140E] px-7 py-12 sm:px-14 sm:py-16 text-center text-[#F7F4EC] [box-shadow:inset_0_1px_0_rgba(255,236,188,0.28),0_38px_90px_-24px_rgba(5,20,14,0.65)]"
      >
        <motion.img
          style={{ y: bgY }}
          src={assetPath("/assets/cinema-sanctuary-bg.png")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#05140E]/65"
        />

        <motion.div
          style={{ scale: haloScale }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          animate={{ opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(197, 155, 64, 0.25) 0%, rgba(5, 20, 14, 0) 70%)",
            }}
          />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative flex flex-col items-center">
            <motion.img
              style={{ y: logoY }}
              src={assetPath("/assets/noor-icon-c.png")}
              alt="Lambang resmi Noor Qalam"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-[26px] object-cover border-2 border-[#DFC07A]/65 shadow-[0_24px_55px_-12px_rgba(197,155,64,0.55)]"
            />
            <div
              aria-hidden="true"
              className="mt-1 h-2.5 w-20 rounded-full bg-[#DFC07A]/25 blur-md"
            />
          </div>

          <div className="mt-4 font-arabic text-2xl text-[#DFC07A]">
            نُورُ الإِيمَانِ
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium max-w-2xl leading-tight">
            Hadir Menemani Setiap{" "}
            <span className="italic text-[#DFC07A]">Langkah Ibadah</span> Anda.
          </h2>
          <p className="mt-3.5 max-w-2xl text-sm sm:text-base text-[#F7F4EC]/78 leading-relaxed">
            Mushaf Al-Qur&apos;an LPMQ Kemenag RI &amp; Asbabun Nuzul, Mode
            Gelap Kiswah, Kiblat Satelit, Rute Ka&apos;bah &amp; Mode AR, 12
            panduan Sholat Sunnah, 316 doa terstruktur, 9 kitab hadits, dan
            Ramadhan Hub — dirancang untuk ketenangan dan presisi.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href="https://play.google.com/store/apps/details?id=com.noor.muslim.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#DFC07A] to-[#C59B40] px-7 py-3.5 text-sm font-semibold text-[#081C15] shadow-[inset_0_1px_0_rgba(255,248,225,0.6),0_16px_35px_-10px_rgba(197,155,64,0.6)] hover:brightness-105 transition-all"
            >
              <Smartphone className="w-4 h-4" />
              Early Access di Google Play
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFC07A]/40 bg-[#0A221A]/80 backdrop-blur-md px-6 py-3.5 text-sm font-medium text-[#F7F4EC] hover:border-[#DFC07A] transition-colors"
            >
              <ArrowUp className="w-4 h-4 text-[#DFC07A]" />
              Kembali ke Atas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
