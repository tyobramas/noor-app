"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { BookMarked, Compass, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/asset";

interface NisaTopic {
  id: string;
  label: string;
  question: string;
  answer: string;
  reference: string;
}

const TOPICS: NisaTopic[] = [
  {
    id: "hati",
    label: "Penyejuk Hati",
    question:
      "Berikan ayat Al-Qur'an dan doa penguat hati saat sedang gelisah.",
    answer:
      "Tenangkan hati dengan memperbanyak dzikir dan membaca firman Allah tentang ketenteraman jiwa. Ingatkan diri bahwa setiap kesulitan selalu diiringi kemudahan, lalu tutup dengan doa memohon keteguhan dan kelapangan dada.",
    reference: "QS. Ar-Ra'd: 28 · QS. Al-Insyirah: 5–6",
  },
  {
    id: "safar",
    label: "Fikih Safar",
    question:
      "Bagaimana syarat dan tata cara shalat jamak qashar saat bepergian?",
    answer:
      "Shalat fardhu 4 rakaat (Dzuhur, Ashar, Isya) dapat diringkas menjadi 2 rakaat saat melakukan perjalanan jauh yang dibolehkan sesuai jarak safar menurut pendapat ulama muktabar. Jamak taqdim atau ta'khir membantu menjaga shalat tetap tepat waktu.",
    reference: "QS. An-Nisa': 101 · Fikih Safar Muktabar",
  },
  {
    id: "rezeki",
    label: "Rezeki Berkah",
    question:
      "Doa dan amalan apa yang dianjurkan agar dilancarkan rezeki yang halal?",
    answer:
      "Selain ikhtiar yang jujur, perbanyak istighfar, menjaga silaturahmi, dan memanjatkan doa Nabi ﷺ memohon kecukupan dari yang halal agar dijauhkan dari yang haram.",
    reference: "HR. at-Tirmidzi No. 3563 (Hasan)",
  },
  {
    id: "zakat",
    label: "Zakat Penghasilan",
    question:
      "Bagaimana cara menghitung zakat penghasilan yang sesuai nisab?",
    answer:
      "Acuan umum zakat penghasilan merujuk pada nisab setara 85 gram emas dengan kadar 2,5% dari penghasilan yang telah memenuhi ketentuan. Untuk perhitungan cepat, Anda juga dapat memakai fitur Kalkulator Zakat langsung di Noor Qalam.",
    reference: "Panduan Zakat & Kalkulator Noor Qalam",
  },
];

export function NisaAiShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TOPICS[activeIndex];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      id="nisa"
      ref={sectionRef}
      className="relative mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Calm Editorial Narrative + Interactive Verified Topic Excerpt */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 border-b border-[#C59B40]/45 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            <Compass className="w-3.5 h-3.5" />
            <span>Asisten Islami · NISA</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-[#081C15]">
            Bertanya dengan Tenang,{" "}
            <span className="italic text-[#8E6F2B]">
              Berlandaskan Rujukan.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#515C56]">
            <strong>NISA</strong> (<em>Noor Islamic Smart Assistant</em>) adalah
            ruang tanya-jawab seputar ibadah harian, doa, fikih praktis, hingga
            pengingat penyejuk hati. Dirancang sederhana tanpa akun — jawaban
            disajikan santun dengan rujukan ayat dan hadits agar mudah dicek
            kembali.
          </p>

          {/* Topic Selector Pills matching actual app screen */}
          <div
            role="tablist"
            aria-label="Contoh topik pilihan NISA"
            className="mt-7 flex flex-wrap gap-2"
          >
            {TOPICS.map((topic, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#081C15] text-[#DFC07A] border border-[#081C15] shadow-sm"
                      : "bg-[#EFEAE0]/90 text-[#515C56] border border-[#C59B40]/28 hover:border-[#C59B40]/60 hover:text-[#081C15]"
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          {/* Quiet Editorial Excerpt Card */}
          <div className="mt-5 rounded-3xl border border-[#C59B40]/35 bg-[#FBF9F4]/95 p-6 sm:p-7 [box-shadow:inset_0_1px_0_rgba(255,255,255,0.9),0_22px_50px_-22px_rgba(8,28,21,0.18)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-xl sm:text-2xl italic leading-snug text-[#081C15]">
                  &ldquo;{current.question}&rdquo;
                </p>

                <div className="my-4 h-px bg-[#C59B40]/25" />

                <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                  {current.answer}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#8E6F2B]">
                  <BookMarked className="w-3.5 h-3.5 shrink-0" />
                  <span>{current.reference}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Honest Amanah & Privacy Strip */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#C59B40]/25 bg-[#EFEAE0]/70 px-4 py-3.5 text-xs sm:text-sm leading-relaxed text-[#3E4943]">
            <ShieldCheck className="w-4 h-4 text-[#8E6F2B] shrink-0 mt-0.5" />
            <p>
              NISA dibatasi khusus topik keislaman sebagai sarana edukasi awal —
              bukan pengganti ulama atau mufti. Riwayat percakapan tersimpan
              lokal di perangkat Anda dan hanya memerlukan internet saat Anda
              mengirim pertanyaan.
            </p>
          </div>
        </div>

        {/* Right: Authentic Titanium-Gold 3D Phone Frame */}
        <div
          className="lg:col-span-5 flex flex-col items-center"
          style={{ perspective: 1200 }}
        >
          <motion.div style={{ y: phoneY }} className="relative will-change-transform">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[250px] h-10 rounded-full bg-[#081C15]/32 blur-xl"
            />
            <div
              className="relative rounded-[44px] border-[3px] border-[#DFC07A]/65 bg-gradient-to-b from-[#13382B] to-[#05140F] p-3 [box-shadow:inset_0_1px_0_rgba(255,240,200,0.5),0_42px_90px_-20px_rgba(8,28,21,0.5)] w-[276px] sm:w-[300px]"
              style={{ transform: "rotateY(-5deg) rotateX(2deg)" }}
            >
              <div className="relative overflow-hidden rounded-[33px] bg-[#081C15] aspect-[9/19.5]">
                <img
                  src={assetPath("/assets/ss_nisa_ai.jpg")}
                  alt="Tampilan asli asisten Islami NISA AI di aplikasi Noor Qalam dalam Mode Gelap Kiswah"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.11]"
                />
              </div>
            </div>
          </motion.div>
          <p className="mt-5 text-xs text-[#515C56]">
            Tangkapan layar asli NISA dalam Mode Gelap Kiswah
          </p>
        </div>
      </div>
    </section>
  );
}
