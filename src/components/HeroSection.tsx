"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, BookOpen, Sparkles, WifiOff } from "lucide-react";
import { assetPath } from "@/lib/asset";

const HERO_SLIDES = [
  {
    id: "kiswah",
    label: "Mode Kiswah",
    image: "/assets/ss_home_dark.jpg",
    alt: "Beranda aplikasi Noor Qalam dalam Mode Gelap Kiswah",
  },
  {
    id: "qibla-ar",
    label: "Kiblat AR",
    image: "/assets/ss_qibla_ar.jpg",
    alt: "Halaman Kiblat AR dengan sajadah 3D dan aura emas-zamrud saat sejajar",
  },
  {
    id: "qibla-sat",
    label: "Satelit",
    image: "/assets/ss_qibla.jpg",
    alt: "Halaman Arah Kiblat mode Peta Satelit dengan kompas emas presisi",
  },
  {
    id: "asbabun-nuzul",
    label: "Asbabun Nuzul",
    image: "/assets/ss_asbabun_nuzul.jpg",
    alt: "Tampilan Asbabun Nuzul resmi LPMQ Kemenag RI di Al-Qur'an Noor Qalam",
  },
  {
    id: "beranda-terang",
    label: "Mode Terang",
    image: "/assets/ss_home.jpg",
    alt: "Beranda aplikasi Noor Qalam dalam Mode Terang menampilkan jadwal sholat 6 fase",
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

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
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const badgeLeftY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const badgeRightY = useTransform(scrollYProgress, [0, 1], [0, -60]);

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
    setIsPaused(false);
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

            {/* Interactive 3-Phone 3D Depth Orbit Carousel */}
            <div
              onPointerEnter={() => setIsPaused(true)}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="lg:col-span-6 relative flex flex-col items-center justify-center py-4 sm:py-6"
              style={{ perspective: 1400 }}
            >
              <motion.div
                style={{
                  y: stageY,
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative flex items-center justify-center w-full max-w-[560px] h-[520px] sm:h-[580px]"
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

                {/* Orbital Phone Slides (smooth shrink / grow / depth fade) */}
                {HERO_SLIDES.map((slide, idx) => {
                  const half = Math.floor(HERO_SLIDES.length / 2);
                  let offset = idx - activeIndex;
                  if (offset > half) offset -= HERO_SLIDES.length;
                  if (offset < -half) offset += HERO_SLIDES.length;

                  const isCenter = offset === 0;
                  const isLeft = offset === -1;
                  const isRight = offset === 1;
                  const isVisibleSide = isLeft || isRight;

                  const targetX = isCenter
                    ? 0
                    : isLeft
                      ? -148
                      : isRight
                        ? 148
                        : offset < 0
                          ? -42
                          : 42;
                  const targetY = isCenter
                    ? 0
                    : isLeft
                      ? 18
                      : isRight
                        ? 22
                        : 38;
                  const targetScale = isCenter
                    ? 1
                    : isVisibleSide
                      ? 0.78
                      : 0.64;
                  const targetRotate = isCenter
                    ? 0
                    : isLeft
                      ? -6
                      : isRight
                        ? 6
                        : 0;
                  const targetOpacity = isCenter
                    ? 1
                    : isVisibleSide
                      ? 0.88
                      : 0;
                  const zIndex = isCenter ? 20 : isVisibleSide ? 10 : 1;

                  return (
                    <motion.button
                      key={slide.id}
                      type="button"
                      aria-label={`Tampilkan layar ${slide.label}`}
                      aria-pressed={isCenter}
                      tabIndex={isCenter || isVisibleSide ? 0 : -1}
                      onClick={() => setActiveIndex(idx)}
                      initial={false}
                      animate={{
                        x: targetX,
                        y: targetY,
                        scale: targetScale,
                        rotate: targetRotate,
                        opacity: targetOpacity,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                      }
                      style={{ zIndex }}
                      className={`absolute rounded-[40px] p-2.5 text-left transition-colors will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07A] ${
                        isCenter
                          ? "block w-[252px] sm:w-[274px] border-[3px] border-[#DFC07A]/75 bg-gradient-to-b from-[#173A2C] via-[#04110C] to-[#04110C] [box-shadow:inset_0_1px_0_rgba(255,240,200,0.55),0_45px_100px_-15px_rgba(0,0,0,0.92)] cursor-default"
                          : isVisibleSide
                            ? "hidden sm:block w-[262px] border-[2.5px] border-[#C59B40]/45 bg-[#04110C] shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85)] hover:border-[#DFC07A]/75 cursor-pointer"
                            : "hidden sm:block w-[262px] border-[2px] border-[#C59B40]/20 bg-[#04110C] pointer-events-none"
                      }`}
                    >
                      <div className="relative overflow-hidden rounded-[31px] bg-[#081C15] aspect-[9/19.5]">
                        <img
                          src={assetPath(slide.image)}
                          alt={slide.alt}
                          className="h-full w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
                        />
                      </div>
                    </motion.button>
                  );
                })}

                {/* 3D Glass Floating Chip 1 — Clear of center phone UI */}
                <motion.div
                  style={{ y: badgeLeftY }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.38 }}
                  className="pointer-events-none hidden sm:flex items-center gap-3 absolute left-0 bottom-5 z-30 rounded-2xl border border-[#DFC07A]/40 bg-[#071912]/90 backdrop-blur-2xl px-4 py-2.5 [box-shadow:inset_0_1px_0_rgba(255,236,188,0.35),0_24px_45px_-12px_rgba(0,0,0,0.8)]"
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
                  className="pointer-events-none hidden sm:flex items-center gap-3 absolute -right-1 top-2 z-30 rounded-2xl border border-[#DFC07A]/40 bg-[#071912]/90 backdrop-blur-2xl px-4 py-2.5 [box-shadow:inset_0_1px_0_rgba(255,236,188,0.35),0_24px_45px_-12px_rgba(0,0,0,0.8)]"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C59B40]/20 text-[#DFC07A]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F7F4EC]">
                      Mode Kiswah &amp; Kiblat AR
                    </div>
                    <div className="text-[11px] text-[#F7F4EC]/70">
                      Nyaman di Ponsel, Tablet &amp; Widget
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Compact Orbital Indicator Pills */}
              <div
                aria-label="Pilih pratinjau layar utama"
                className="relative z-30 mt-3 flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#DFC07A]/25 bg-[#071912]/78 backdrop-blur-md p-1"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        isActive
                          ? "text-[#081C15]"
                          : "text-[#F7F4EC]/72 hover:text-[#DFC07A]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-orbit-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-b from-[#DFC07A] to-[#C59B40]"
                        />
                      )}
                      <span className="relative z-10">{slide.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
