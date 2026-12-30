import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Sumber Data & Disclaimer — Noor Qalam (com.noor.muslim.app)",
  description:
    "Transparansi sumber rujukan mushaf Al-Qur'an, Asbabun Nuzul, hadits, doa, jadwal sholat, serta batasan Kiblat AR, asisten AI, dan kalkulator syariah pada aplikasi Noor Qalam.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#151B18] overflow-x-clip">
      <Navbar />

      <section className="pt-28 sm:pt-36 pb-12 border-b border-[#C59B40]/25 bg-[#EFEAE0]/60">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Transparansi &amp; Amanah Konten
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#081C15]">
            Sumber Rujukan &amp; Disclaimer
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#515C56]">
            Kejelasan sumber teks keagamaan dan batas tanggung jawab fitur
            digital di aplikasi <strong>Noor Qalam</strong> (
            <code className="rounded bg-[#081C15]/8 px-1.5 py-0.5 text-xs text-[#081C15]">
              com.noor.muslim.app
            </code>
            ).
          </p>
        </div>
      </section>

      <main className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-12">
          <section className="space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-[#081C15] border-b border-[#C59B40]/30 pb-3">
              1. Sumber Rujukan Data Utama
            </h2>
            <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#2C3530]">
              <li>
                <strong>Al-Qur&apos;an &amp; Terjemahan Indonesia:</strong>{" "}
                Bersumber dari API Resmi Lajnah Pentashihan Mushaf Al-Qur&apos;an
                (LPMQ) Kementerian Agama Republik Indonesia (114 surah, 6.236
                ayat) dan disimpan secara terkompresi di perangkat agar dapat
                dibaca offline.
              </li>
              <li>
                <strong>Pewarnaan Tajwid:</strong> Menggunakan skrip Uthmani dan
                anotasi hukum bacaan dari Quran.com API v4 saat surah tersedia
                pada cache Uthmani.
              </li>
              <li>
                <strong>Asbabun Nuzul &amp; Penyuntingan Konten:</strong>{" "}
                Catatan sebab turunnya ayat pilihan dirujuk dari sumber
                terverifikasi seperti buku Asbabun Nuzul terbitan LPMQ Kemenag
                RI dan kitab tafsir mu&apos;tabar. Pemeriksaan kualitas dan
                ketepatan isi turut disunting oleh{" "}
                <strong>Lusa Indah Prahartiwi, M.Kom</strong> (Penyunting
                Konten).
              </li>
              <li>
                <strong>316 Doa, Dzikir &amp; Panduan Sholat Bergambar:</strong>{" "}
                Kumpulan doa harian dan wirid ba&apos;da sholat yang tertata
                dalam 10 kategori beserta panduan sholat berilustrasi untuk
                memudahkan pembelajaran ibadah sehari-hari.
              </li>
              <li>
                <strong>9 Kitab Hadits Mu&apos;tabar (Kutubut Tis&apos;ah):</strong>{" "}
                Shahih Al-Bukhari, Shahih Muslim, Sunan Abu Dawud, Jami&apos;
                At-Tirmidzi, Sunan An-Nasa&apos;i, Sunan Ibnu Majah, Musnad
                Ahmad, Muwaththa&apos; Malik, dan Sunan Ad-Darimi.
              </li>
              <li>
                <strong>Jadwal Sholat, Imsakiyah &amp; Kalender Hijriyah:</strong>{" "}
                Mengikuti parameter hisab Kementerian Agama RI (Metode Kemenag)
                dengan dukungan hisab astronomis lokal saat perangkat tidak
                terhubung ke internet serta opsi koreksi hilal.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-[#081C15] border-b border-[#C59B40]/30 pb-3">
              2. Disclaimer Edukatif &amp; Teknis
            </h2>
            <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#2C3530]">
              <li>
                <strong>Asisten NISA AI:</strong> NISA AI adalah asisten
                kecerdasan buatan yang dibatasi untuk topik keislaman sebagai
                sarana edukasi dan pengingat awal. NISA bukan mufti dan tidak
                menggantikan ulama/ustadz. Untuk penetapan hukum fikih yang
                krusial, selalu rujuk langsung kepada ustadz atau lembaga fatwa
                terpercaya.
              </li>
              <li>
                <strong>Kalkulator Zakat, Fidyah &amp; Waris (Faraidh):</strong>{" "}
                Seluruh hasil perhitungan dalam aplikasi bersifat simulasi dan
                panduan edukatif awal. Khusus pembagian harta waris yang
                kompleks di lapangan, sangat dianjurkan berkonsultasi ke ahli
                faraidh, KUA, atau Pengadilan Agama setempat.
              </li>
              <li>
                <strong>Kompas Kiblat, Kiblat AR &amp; Jadwal Adzan Perangkat:</strong>{" "}
                Akurasi kompas magnetik dan tampilan Kiblat AR (termasuk
                panduan sajadah di kamera) bergantung pada kalibrasi sensor
                gerak dan magnet perangkat, pencahayaan ruangan, kondisi
                permukaan lantai, serta bebas gangguan logam di sekitar Anda.
                Selalu perhatikan keselamatan lingkungan sekitar saat
                menggunakan kamera. Ketepatan waktu alarm mengikuti jam sistem
                perangkat Android serta izin manajemen baterai masing-masing;
                tetap utamakan seruan adzan masjid setempat.
              </li>
            </ul>
          </section>

          <section className="space-y-4 rounded-3xl border border-[#C59B40]/35 bg-[#EFEAE0] p-7">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#081C15]">
              3. Pelaporan Kesalahan &amp; Koreksi
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
              Kami sangat menghargai peran umat dan para guru mengaji dalam
              menjaga kemurnian teks Al-Qur&apos;an, hadits, doa, maupun bacaan
              kitab di aplikasi Noor Qalam. Jika Anda menemukan kesalahan penulisan
              huruf, harakat, terjemahan, atau ketidaksesuaian konten, mohon
              kirimkan laporan beserta tangkapan layar ke:
            </p>
            <p className="text-sm sm:text-base">
              <strong>Email Koreksi Konten:</strong>{" "}
              <a
                href="mailto:bramastyokusumo@gmail.com?subject=Laporan%20Koreksi%20Konten%20Noor%20Qalam"
                className="text-[#8E6F2B] underline underline-offset-4 hover:text-[#081C15]"
              >
                bramastyokusumo@gmail.com
              </a>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
