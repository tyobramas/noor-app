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
  { label: "Atmosfer", href: "/#atmosfer" },
  { label: "Fitur", href: "/#fitur" },
  { label: "Mushaf", href: "/#mushaf" },
  { label: "NISA AI", href: "/#nisa" },
  { label: "Galeri", href: "/#galeri" },
];

export function Navbar({ darkHero = false }: { darkHero?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 44);
  });

  const isLightOnTop = darkHero && !scrolled;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex flex-col items-center pointer-events-none px-4 sm:px-6"
      style={{ perspective: 1100 }}
    >
      <motion.div
        layout
        initial={false}
        animate={
          scrolled
            ? { y: 12, scale: 0.99, rotateX: 0 }
            : { y: 0, scale: 1, rotateX: 0 }
        }
        transition={{ type: "spring", stiffness: 250, damping: 28 }}
        className={`pointer-events-auto relative w-full overflow-hidden transition-all duration-500 will-change-transform ${
          scrolled
            ? "max-w-5xl rounded-full bg-[#071912]/88 backdrop-blur-2xl border border-[#DFC07A]/30 px-5 py-2.5 [box-shadow:inset_0_1px_0_rgba(255,236,188,0.42),inset_0_-1.5px_0_rgba(0,0,0,0.65),0_28px_65px_-12px_rgba(0,0,0,0.72),0_12px_28px_-8px_rgba(8,28,21,0.58),0_0_0_1px_rgba(223,192,122,0.28)]"
            : `max-w-7xl rounded-none px-2 sm:px-4 py-3.5 ${
                isLightOnTop
                  ? "bg-transparent border-b border-white/10"
                  : "bg-[#F7F4EC]/90 backdrop-blur-md border-b border-[#C59B40]/20"
              }`
        }`}
      >
        {/* Top glass specular glare strip when floating in 3D */}
        {scrolled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE8B3]/75 to-transparent"
          />
        )}

        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setActiveHash("")}
            className="flex items-center gap-3 group shrink-0"
          >
            <img
              src={assetPath("/assets/noor-icon-c.png")}
              alt="Logo Noor Qalam"
              className={`rounded-xl object-cover border border-[#DFC07A]/55 shadow-[0_6px_18px_-4px_rgba(197,155,64,0.45)] transition-all duration-300 ${
                scrolled ? "w-8 h-8" : "w-10 h-10"
              } group-hover:scale-105`}
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-serif tracking-[0.16em] font-semibold whitespace-nowrap transition-colors ${
                  scrolled
                    ? "text-base text-[#F7F4EC]"
                    : isLightOnTop
                      ? "text-lg text-[#F7F4EC]"
                      : "text-lg text-[#081C15]"
                }`}
              >
                NOOR QALAM
              </span>
              <span
                className={`text-[10px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors ${
                  scrolled || isLightOnTop
                    ? "text-[#DFC07A]/80"
                    : "text-[#515C56]"
                }`}
              >
                Light Your Path
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1 lg:gap-2 shrink-0">
            {NAV_ITEMS.map((item) => {
              const normalizedPath = pathname.replace(/\/$/, "") || "/";
              const isHashItem = item.href.includes("#");
              const hashPart = isHashItem ? `#${item.href.split("#")[1]}` : "";
              const isActive = isHashItem
                ? normalizedPath === "/" && activeHash === hashPart
                : normalizedPath === "/" && activeHash === "";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHash(hashPart)}
                  className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? scrolled || isLightOnTop
                        ? "bg-[#C59B40]/18 border border-[#DFC07A]/35 text-[#DFC07A] shadow-[inset_0_1px_0_rgba(255,240,200,0.3)]"
                        : "bg-[#EFEAE0] border border-[#C59B40]/40 text-[#081C15] font-semibold shadow-sm"
                      : scrolled || isLightOnTop
                        ? "text-[#F7F4EC]/80 hover:text-[#DFC07A]"
                        : "text-[#515C56] hover:text-[#081C15]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`hidden lg:inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 border transition-colors ${
                scrolled || isLightOnTop
                  ? "border-[#DFC07A]/35 bg-[#0D2C22]/80 text-[#DFC07A] shadow-[inset_0_1px_0_rgba(255,236,188,0.2)]"
                  : "border-[#C59B40]/35 bg-[#EFEAE0] text-[#0D2C22]"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFC07A]" />
              100% Offline • Android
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
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Live scroll progress indicator */}
        <motion.div
          style={{ scaleX }}
          className="origin-left absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C59B40] via-[#FFE29A] to-[#C59B40]"
        />
      </motion.div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mt-3 w-full max-w-md rounded-2xl bg-[#071912]/95 backdrop-blur-2xl border border-[#DFC07A]/30 p-4 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.75)]"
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
                href="mailto:bramastyokusumo@gmail.com"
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
