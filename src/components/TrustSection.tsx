"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/asset";

const PILLARS = [
  {
    code: "01",
    title: "Teks Resmi LPMQ Kemenag RI",
    body: "114 surah (6.236 ayat) diaudit untuk keutuhan harakat dan terjemahan, dibundel terkompresi agar siap dibaca tanpa kuota.",
  },
  {
    code: "02",
    title: "9 Kitab Hadits Kutubut Tis'ah",
    body: "Shahih Al-Bukhari, Shahih Muslim, Abu Dawud, Tirmidzi, An-Nasa'i, Ibnu Majah, Ahmad, Malik, dan Ad-Darimi dalam satu genggaman.",
  },
  {
    code: "03",
    title: "Offline-First Tanpa Akun & Iklan",
    body: "Seluruh penanda baca, catatan Ramadhan, dan preferensi disimpan lokal di perangkat. Zero ad SDKs dan zero tracking.",
  },
  {
    code: "04",
    title: "NISA AI dengan Guardrail Ketat",
    body: "Asisten tanya-jawab edukatif khusus topik keislaman disertai rujukan sopan dan pengingat untuk selalu merujuk kepada ulama/ustadz.",
  },
];

export function TrustSection() {
  const sanctuaryRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sanctuaryRef,
    offset: ["start end", "end start"],
  });

  const haloScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);
  const logoY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 sm:pb-28">
      {/* 4-Pillar Editorial Grid Separated by Antique Gold Hairlines */}
      <div className="border-t border-b border-[#C59B40]/35 py-14 sm:py-16">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Amanah &amp; Transparansi Data
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#081C15]">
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
              className="py-6 md:py-2 md:px-6 first:pl-0 last:pr-0"
            >
              <span className="font-serif text-xl font-semibold text-[#C59B40]">
                {pillar.code}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#081C15]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#515C56]">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Closing Dark Emerald Sanctuary CTA */}
      <div
        ref={sanctuaryRef}
        className="relative mt-16 overflow-hidden rounded-[32px] bg-[#081C15] px-7 py-14 sm:px-14 sm:py-16 text-center text-[#F7F4EC] shadow-[0_35px_85px_-25px_rgba(8,28,21,0.5)]"
      >
        <motion.div
          style={{ scale: haloScale }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full"
          animate={{ opacity: [0.65, 0.9, 0.65] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(197, 155, 64, 0.22) 0%, rgba(8, 28, 21, 0) 70%)",
            }}
          />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center">
          <motion.img
            style={{ y: logoY }}
            src={assetPath("/assets/noor-logo.png")}
            alt="Lambang resmi Noor"
            className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_12px_30px_rgba(197,155,64,0.35)]"
          />

          <div className="mt-5 font-arabic text-2xl text-[#DFC07A]">
            نُورُ الإِيمَانِ
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium max-w-2xl leading-tight">
            Kepatuhan Privasi &amp; Transparansi Sumber untuk{" "}
            <span className="italic text-[#DFC07A]">Google Play Store</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#F7F4EC]/75 leading-relaxed">
            Baca dokumen resmi Kebijakan Privasi dwibahasa serta Sumber Rujukan
            &amp; Disclaimer aplikasi Noor (<code>com.noor.muslim.app</code>).
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/privacy"
              className="inline-flex items-center gap-2 rounded-full bg-[#C59B40] px-7 py-3.5 text-sm font-semibold text-[#081C15] hover:bg-[#DFC07A] transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Baca Kebijakan Privasi
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/terms"
              className="inline-flex items-center gap-2 rounded-full border border-[#C59B40]/45 bg-[#0D2C22]/70 px-6 py-3.5 text-sm font-medium text-[#F7F4EC] hover:border-[#DFC07A] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#DFC07A]" />
              Sumber &amp; Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
