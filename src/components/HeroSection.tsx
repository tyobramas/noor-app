"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ShieldCheck, Sparkles, WifiOff } from "lucide-react";
import { assetPath } from "@/lib/asset";

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked Shrink transition of the whole dark emerald sanctuary frame
  const containerScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const containerRadius = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const containerY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  // Multi-layer parallax layers
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.18]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const phoneScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const phoneRotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const cardTopY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cardBottomY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const mandalaY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section ref={heroRef} className="relative bg-[#F7F4EC] pt-0 pb-6 sm:pb-12">
      <motion.div
        style={{
          scale: containerScale,
          borderRadius: containerRadius,
          y: containerY,
        }}
        className="relative overflow-hidden bg-[#081C15] text-[#F7F4EC] shadow-[0_35px_90px_-25px_rgba(8,28,21,0.55)] will-change-transform"
      >
        {/* Subtle Sanctuary Lighting & Geometric Star Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 55% at 74% 28%, rgba(197, 155, 64, 0.16) 0%, rgba(13, 44, 34, 0.45) 45%, rgba(8, 28, 21, 0) 100%)",
          }}
        />
        <motion.div
          style={{ y: mandalaY, rotate: mandalaRotate }}
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-36 w-[620px] h-[620px] opacity-[0.07]"
        >
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
            <g stroke="#DFC07A" strokeWidth="0.6">
              <circle cx="100" cy="100" r="94" />
              <circle cx="100" cy="100" r="70" />
              <rect x="44" y="44" width="112" height="112" />
              <rect
                x="44"
                y="44"
                width="112"
                height="112"
                transform="rotate(45 100 100)"
              />
              <polygon points="100,12 122,78 188,100 122,122 100,188 78,122 12,100 78,78" />
            </g>
          </svg>
        </motion.div>

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Editorial Copy Column */}
            <motion.div
              style={{ y: copyY, opacity: copyOpacity }}
              className="lg:col-span-7 flex flex-col items-start"
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3 rounded-full border border-[#C59B40]/35 bg-[#0D2C22]/75 px-4 py-1.5 text-xs tracking-[0.14em] uppercase text-[#DFC07A]"
              >
                <span className="font-arabic text-base tracking-normal text-[#DFC07A]">
                  نُورُ الإِيمَانِ
                </span>
                <span className="h-3 w-px bg-[#C59B40]/35" />
                <span>Pendamping Ibadah Harian</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-7 font-serif text-4xl sm:text-6xl lg:text-[4.15rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#F7F4EC]"
              >
                Ketenangan Ibadah dalam{" "}
                <span className="italic text-[#DFC07A]">Cahaya Presisi</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F7F4EC]/78"
              >
                Mushaf Al-Qur&apos;an resmi LPMQ Kemenag RI (6.236 ayat) 100%
                offline, jadwal sholat &amp; imsakiyah presisi dengan langit 6
                fase waktu, 9 kitab hadits Kutubut Tis&apos;ah, serta asisten
                edukatif NISA AI — tanpa akun, tanpa iklan.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#fitur"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C59B40] px-7 py-3.5 text-sm font-semibold text-[#081C15] shadow-[0_14px_34px_-10px_rgba(197,155,64,0.65)] hover:bg-[#DFC07A] transition-colors"
                >
                  Jelajahi Fitur Utama
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C59B40]/45 bg-[#0D2C22]/55 px-6 py-3.5 text-sm font-medium text-[#F7F4EC] hover:border-[#DFC07A] hover:bg-[#0D2C22] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#DFC07A]" />
                  Kebijakan Privasi
                </Link>
              </motion.div>

              {/* Editorial Proof Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.45 }}
                className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 sm:gap-10 w-full max-w-lg"
              >
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFC07A]">
                    6.236
                  </div>
                  <div className="mt-1 text-xs text-[#F7F4EC]/65">
                    Ayat LPMQ Offline
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFC07A]">
                    9 Kitab
                  </div>
                  <div className="mt-1 text-xs text-[#F7F4EC]/65">
                    Kutubut Tis&apos;ah
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFC07A]">
                    0 Iklan
                  </div>
                  <div className="mt-1 text-xs text-[#F7F4EC]/65">
                    Tanpa Pelacakan
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Parallax Flagship Phone Column */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end [perspective:1200px]">
              {/* Parallax Floating Card 1 */}
              <motion.div
                style={{ y: cardTopY }}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="hidden sm:flex items-center gap-3 absolute -left-4 lg:-left-10 top-12 z-20 rounded-2xl border border-[#C59B40]/35 bg-[#081C15]/85 backdrop-blur-xl px-4 py-3 shadow-2xl"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C59B40]/20 text-[#DFC07A]">
                  <WifiOff className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F7F4EC]">
                    100% Offline-First
                  </div>
                  <div className="text-[11px] text-[#F7F4EC]/68">
                    Mushaf, Kiblat &amp; Hisab Lokal
                  </div>
                </div>
              </motion.div>

              {/* Main Device Frame with 3D Scroll Parallax */}
              <motion.div
                style={{
                  y: phoneY,
                  scale: phoneScale,
                  rotateX: phoneRotateX,
                }}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.95,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-[268px] sm:w-[296px] rounded-[40px] border-[3px] border-[#C59B40]/55 bg-[#04110C] p-2.5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.75)] will-change-transform"
              >
                <div className="relative overflow-hidden rounded-[31px] bg-[#081C15] aspect-[9/19.5]">
                  <img
                    src={assetPath("/assets/ss_home.jpg")}
                    alt="Beranda aplikasi Noor menampilkan jadwal sholat 6 fase dan menu utama"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>

              {/* Parallax Floating Card 2 */}
              <motion.div
                style={{ y: cardBottomY }}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.45 }}
                className="hidden sm:flex items-center gap-3 absolute -right-2 lg:-right-6 bottom-10 z-20 rounded-2xl border border-[#C59B40]/35 bg-[#081C15]/85 backdrop-blur-xl px-4 py-3 shadow-2xl"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C59B40]/20 text-[#DFC07A]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F7F4EC]">
                    Widget 6 Fase Langit
                  </div>
                  <div className="text-[11px] text-[#F7F4EC]/68">
                    Subuh hingga Tahajud Real-Time
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
