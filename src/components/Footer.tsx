import Link from "next/link";
import { assetPath } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="border-t border-[#C59B40]/30 bg-[#081C15] text-[#F7F4EC]/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={assetPath("/assets/noor-logo.png")}
                alt="Logo Noor"
                className="w-9 h-9 object-contain"
              />
              <div>
                <div className="font-serif text-lg tracking-[0.22em] font-semibold text-[#F7F4EC]">
                  NOOR
                </div>
                <div className="font-arabic text-base text-[#DFC07A]">
                  نُورُ الإِيمَانِ
                </div>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <Link
              href="/"
              className="hover:text-[#DFC07A] transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[#DFC07A] transition-colors"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#DFC07A] transition-colors"
            >
              Sumber Data &amp; Disclaimer
            </Link>
            <a
              href="mailto:bramastyo.kusumo@gmail.com"
              className="hover:text-[#DFC07A] transition-colors"
            >
              bramastyo.kusumo@gmail.com
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F7F4EC]/55">
          <span>
            © 2026 Noor Muslim App (<code className="text-[#DFC07A]">com.noor.muslim.app</code>).
          </span>
          <span>Al-Qur&apos;an LPMQ Kemenag RI &amp; Pendamping Ibadah Offline</span>
        </div>
      </div>
    </footer>
  );
}
