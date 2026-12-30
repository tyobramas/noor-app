import Link from "next/link";
import { assetPath } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="border-t border-[#C59B40]/30 bg-[#05140E] text-[#F7F4EC]/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-9">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <Link href="/" className="inline-flex items-center gap-3">
            <img
              src={assetPath("/assets/noor-icon-c.png")}
              alt="Logo Noor Qalam"
              className="w-9 h-9 rounded-xl object-cover border border-[#DFC07A]/45 shadow-md"
            />
            <div>
              <div className="font-serif text-base tracking-[0.18em] font-semibold text-[#F7F4EC]">
                NOOR QALAM
              </div>
              <div className="font-arabic text-sm text-[#DFC07A]">
                نُورُ الإِيمَانِ
              </div>
            </div>
          </Link>

          <p className="text-xs sm:text-sm text-[#F7F4EC]/65">
            Al-Qur&apos;an LPMQ Kemenag RI &amp; Pendamping Ibadah Muslim Offline
          </p>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F7F4EC]/50">
          <span>© 2026 Noor Qalam.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="hover:text-[#DFC07A] transition-colors"
            >
              Privasi
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#DFC07A] transition-colors"
            >
              Sumber &amp; Disclaimer
            </Link>
            <a
              href="mailto:bramastyokusumo@gmail.com"
              className="hover:text-[#DFC07A] transition-colors"
            >
              bramastyokusumo@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
