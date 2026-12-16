"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { assetPath } from "@/lib/asset";

const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Fitur", href: "/#fitur" },
  { label: "Privasi", href: "/privacy" },
  { label: "Sumber", href: "/terms" },
];

export function Navbar({ darkHero = false }: { darkHero?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  const isLightOnTop = darkHero && !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center pointer-events-none px-4 sm:px-6">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className={`pointer-events-auto relative w-full overflow-hidden transition-all duration-500 ${
          scrolled
            ? "mt-3 max-w-4xl rounded-full bg-[#081C15]/88 backdrop-blur-xl border border-[#C59B40]/30 shadow-[0_20px_50px_-15px_rgba(8,28,21,0.45)] px-5 py-2.5"
            : `mt-0 max-w-6xl rounded-none px-2 sm:px-4 py-4 ${
                isLightOnTop
                  ? "bg-transparent border-b border-white/10"
                  : "bg-[#F7F4EC]/88 backdrop-blur-md border-b border-[#C59B40]/20"
              }`
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <img
              src={assetPath("/assets/noor-logo.png")}
              alt="Logo Noor"
              className={`rounded-xl object-contain transition-all duration-300 ${
                scrolled ? "w-8 h-8" : "w-9 h-9"
              } group-hover:scale-105`}
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-serif tracking-[0.22em] font-semibold transition-colors ${
                  scrolled ? "text-base text-[#F7F4EC]" : isLightOnTop ? "text-lg text-[#F7F4EC]" : "text-lg text-[#081C15]"
                }`}
              >
                NOOR
              </span>
              <span
                className={`text-[10px] tracking-[0.16em] uppercase transition-colors ${
                  scrolled || isLightOnTop ? "text-[#DFC07A]/80" : "text-[#515C56]"
                }`}
              >
                Light Your Path
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const normalizedPath = pathname.replace(/\/$/, "") || "/";
              const normalizedHref = item.href.replace(/\/$/, "") || "/";
              const isActive =
                normalizedHref === "/"
                  ? normalizedPath === "/"
                  : !normalizedHref.includes("#") && normalizedPath === normalizedHref;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] font-medium tracking-wide transition-colors ${
                    scrolled || isLightOnTop
                      ? isActive
                        ? "text-[#DFC07A]"
                        : "text-[#F7F4EC]/80 hover:text-[#DFC07A]"
                      : isActive
                        ? "text-[#081C15] font-semibold"
                        : "text-[#515C56] hover:text-[#081C15]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C59B40]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium tracking-wider border transition-colors ${
                scrolled || isLightOnTop
                  ? "border-[#C59B40]/35 bg-[#0D2C22]/75 text-[#DFC07A]"
                  : "border-[#C59B40]/35 bg-[#EFEAE0] text-[#0D2C22]"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59B40]" />
              com.noor.muslim.app
            </span>

            <button
              type="button"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden p-2 rounded-full transition-colors ${
                scrolled || isLightOnTop
                  ? "text-[#F7F4EC] hover:bg-white/10"
                  : "text-[#081C15] hover:bg-black/5"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Live scroll progress indicator */}
        <motion.div
          style={{ scaleX }}
          className="origin-left absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C59B40] via-[#DFC07A] to-[#C59B40]"
        />
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mt-2 w-full max-w-md rounded-2xl bg-[#081C15]/95 backdrop-blur-xl border border-[#C59B40]/30 p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#F7F4EC]/90 hover:bg-white/8 hover:text-[#DFC07A] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="mailto:bramastyo.kusumo@gmail.com"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#DFC07A] hover:bg-white/8 transition-colors"
              >
                Hubungi Pengembang
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
