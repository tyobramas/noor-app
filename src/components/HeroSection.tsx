"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, BookOpen, Sparkles, WifiOff } from "lucide-react";
import { assetPath } from "@/lib/asset";

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked Shrink transition of the dark emerald sanctuary stage
  const containerScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const containerRadius = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const containerY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  // Architectural PNG parallax layer
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);

  // Content & multi-phone parallax velocities
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);
  const centerPhoneY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const centerPhoneScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const backLeftY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const backRightY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const badgeLeftY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const badgeRightY = useTransform(scrollYProgress, [0, 1], [0, -65]);

  // Interactive 3D mouse-tilt for the 3-phone stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltRotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    { stiffness: 140, damping: 22 }
  );
  const tiltRotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [7, -7]),
    { stiffness: 140, damping: 22 }
  );

  function handleStagePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleStagePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section ref={heroRef} className="relative bg-[#F7F4EC] pt-0 pb-4 sm:pb-8">
      <motion.div
        style={{
          scale: containerScale,
          borderRadius: containerRadius,
          y: containerY,
        }}
        className="relative overflow-hidden bg-[#05140E] text-[#F7F4EC] shadow-[0_40px_100px_-25px_rgba(5,20,14,0.68)] will-change-transform"
      >
        {/* Architectural PNG Backdrop with Scroll Depth Parallax (Zero SVG) */}
        <motion.img
          style={{ y: bgY, scale: bgScale }}
          src={assetPath("/assets/hero-sanctuary-bg.png")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85 will-change-transform"
        />

        {/* Directional emerald scrim for sharp typographic legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05140E]/92 via-[#05140E]/58 to-[#05140E]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05140E]/85 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Editorial Copy Column */}
            <motion.div
              style={{ y: copyY, opacity: copyOpacity }}
              className="lg:col-span-6 flex flex-col items-start"
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3 rounded-full border border-[#DFC07A]/35 bg-[#081C15]/80 backdrop-blur-md px-4 py-1.5 text-xs tracking-[0.14em] uppercase text-[#DFC07A] shadow-[inset_0_1px_0_rgba(255,236,188,0.22)]"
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
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 font-serif text-4xl sm:text-6xl lg:text-[4.2rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#F7F4EC]"
              >
                Ketenangan Ibadah dalam{" "}
                <span className="italic text-[#DFC07A]">Cahaya Presisi</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#F7F4EC]/80"
              >
                Mushaf Al-Qur&apos;an resmi LPMQ Kemenag RI (6.236 ayat) offline
                lengkap dengan Asbabun Nuzul, Mode Gelap Kiswah,{" "}
                <strong className="font-semibold text-[#DFC07A]">
                  Kiblat Satelit, Rute Ka&apos;bah &amp; Mode AR
                </strong>
                , 12 panduan Sholat Sunnah, 316 doa terstruktur, 9 kitab hadits
                Kutubut Tis&apos;ah, serta asisten edukatif NISA AI — tanpa
                akun, tanpa iklan.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.26,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#fitur"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#DFC07A] to-[#C59B40] px-7 py-3.5 text-sm font-semibold text-[#081C15] shadow-[inset_0_1px_0_rgba(255,248,225,0.6),0_18px_38px_-10px_rgba(197,155,64,0.65)] hover:brightness-105 transition-all"
                >
                  Jelajahi Fitur Utama
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href="#mushaf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFC07A]/40 bg-[#0A221A]/75 backdrop-blur-md px-6 py-3.5 text-sm font-medium text-[#F7F4EC] shadow-[inset_0_1px_0_rgba(255,236,188,0.18)] hover:border-[#DFC07A] hover:bg-[#0D2C22] transition-all"
                >
                  <BookOpen className="w-4 h-4 text-[#DFC07A]" />
                  Lihat Mode Mushaf
                </a>
              </motion.div>

              {/* Editorial Proof Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.4 }}
                className="mt-10 pt-7 border-t border-white/12 grid grid-cols-3 gap-6 sm:gap-10 w-full max-w-lg"
              >
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFC07A]">
                    6.236
                  </div>
                  <div className="mt-0.5 text-xs text-[#F7F4EC]/70">
                    Ayat LPMQ Offline
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFC07A]">
                    9 Kitab
                  </div>
                  <div className="mt-0.5 text-xs text-[#F7F4EC]/70">
                    Kutubut Tis&apos;ah
                  </div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFC07A]">
                    0 Iklan
                  </div>
                  <div className="mt-0.5 text-xs text-[#F7F4EC]/70">
                    Tanpa Pelacakan
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Interactive 3-Phone 3D Depth Stage */}
            <div
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="lg:col-span-6 relative flex items-center justify-center py-4 sm:py-6"
              style={{ perspective: 1400 }}
            >
              <motion.div
                style={{
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative flex items-center justify-center w-full max-w-[540px] h-[510px] sm:h-[580px]"
              >
                {/* Ambient Golden Floor Plinth Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[360px] h-16 rounded-full bg-black/75 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#C59B40]/14 blur-3xl"
                />

                {/* Back-Left Recessed Phone (Mode Mushaf) */}
                <motion.div
                  style={{ y: backLeftY }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 0.92, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="hidden sm:block absolute left-4 lg:left-2 top-10 -translate-x-6 -rotate-6 scale-[0.78] z-10 rounded-[36px] border-[2.5px] border-[#C59B40]/45 bg-[#04110C] p-2 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)] will-change-transform"
                >
                  <div className="overflow-hidden rounded-[28px] bg-[#081C15] w-[228px] aspect-[9/19.5]">
                    <img
                      src={assetPath("/assets/ss_quran_mushaf.jpg")}
                      alt="Mode Mushaf Al-Qur'an LPMQ di aplikasi Noor Qalam"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.div>

                {/* Back-Right Recessed Phone (Kompas Kiblat) */}
                <motion.div
                  style={{ y: backRightY }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 0.92, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.25 }}
                  className="hidden sm:block absolute right-4 lg:right-2 top-12 translate-x-6 rotate-6 scale-[0.78] z-10 rounded-[36px] border-[2.5px] border-[#C59B40]/45 bg-[#04110C] p-2 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)] will-change-transform"
                >
                  <div className="overflow-hidden rounded-[28px] bg-[#081C15] w-[228px] aspect-[9/19.5]">
                    <img
                      src={assetPath("/assets/ss_qibla.jpg")}
                      alt="Halaman Arah Kiblat peta satelit dengan kompas emas presisi di aplikasi Noor Qalam"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.div>

                {/* Center-Front Flagship Phone (Beranda) */}
                <motion.div
                  style={{ y: centerPhoneY, scale: centerPhoneScale }}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative z-20 w-[252px] sm:w-[276px] rounded-[42px] border-[3px] border-[#DFC07A]/70 bg-gradient-to-b from-[#173A2C] via-[#04110C] to-[#04110C] p-2.5 [box-shadow:inset_0_1px_0_rgba(255,240,200,0.55),0_45px_100px_-15px_rgba(0,0,0,0.9)] will-change-transform"
                >
                  <div className="relative overflow-hidden rounded-[32px] bg-[#081C15] aspect-[9/19.5]">
                    <img
                      src={assetPath("/assets/ss_home.jpg")}
                      alt="Beranda aplikasi Noor Qalam menampilkan jadwal sholat 6 fase dan menu utama"
                      className="h-full w-full object-cover object-top"
                    />
                    {/* Top glass sheen highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
                    />
                  </div>
                </motion.div>

                {/* 3D Glass Floating Chip 1 — Clear of center phone UI */}
                <motion.div
                  style={{ y: badgeLeftY }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.38 }}
                  className="hidden sm:flex items-center gap-3 absolute left-0 bottom-5 z-30 rounded-2xl border border-[#DFC07A]/40 bg-[#071912]/90 backdrop-blur-2xl px-4 py-2.5 [box-shadow:inset_0_1px_0_rgba(255,236,188,0.35),0_24px_45px_-12px_rgba(0,0,0,0.8)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C59B40]/20 text-[#DFC07A]">
                    <WifiOff className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F7F4EC]">
                      Bisa Tanpa Internet
                    </div>
                    <div className="text-[11px] text-[#F7F4EC]/70">
                      Mushaf, Kiblat &amp; Jadwal Sholat
                    </div>
                  </div>
                </motion.div>

                {/* 3D Glass Floating Chip 2 — Clear of top-right screen */}
                <motion.div
                  style={{ y: badgeRightY }}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 }}
                  className="hidden sm:flex items-center gap-3 absolute -right-1 top-2 z-30 rounded-2xl border border-[#DFC07A]/40 bg-[#071912]/90 backdrop-blur-2xl px-4 py-2.5 [box-shadow:inset_0_1px_0_rgba(255,236,188,0.35),0_24px_45px_-12px_rgba(0,0,0,0.8)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C59B40]/20 text-[#DFC07A]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F7F4EC]">
                      Dashboard 6 Fase &amp; Tablet
                    </div>
                    <div className="text-[11px] text-[#F7F4EC]/70">
                      Nyaman di Ponsel, Tablet &amp; Widget
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
