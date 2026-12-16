import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Kebijakan Privasi (Privacy Policy) — Noor (com.noor.muslim.app)",
  description:
    "Kebijakan Privasi resmi aplikasi Noor - Al-Qur'an & Ibadah (com.noor.muslim.app) dalam Bahasa Indonesia dan Bahasa Inggris.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#151B18] overflow-x-clip">
      <Navbar />

      <section className="pt-28 sm:pt-36 pb-12 border-b border-[#C59B40]/25 bg-[#EFEAE0]/60">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F2B]">
            Dokumen Kepatuhan Google Play Console
          </span>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#081C15]">
            Kebijakan Privasi &amp; Perlindungan Data
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#515C56]">
            Aplikasi: <strong>Noor — Al-Qur&apos;an &amp; Ibadah</strong> (
            <code className="rounded bg-[#081C15]/8 px-1.5 py-0.5 text-xs text-[#081C15]">
              com.noor.muslim.app
            </code>
            ) &nbsp;•&nbsp; Diperbarui: <strong>16 Desember 2026</strong>
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#id-policy"
              className="rounded-full bg-[#081C15] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F4EC] hover:bg-[#0D2C22] transition-colors"
            >
              Bahasa Indonesia
            </a>
            <a
              href="#en-policy"
              className="rounded-full border border-[#C59B40]/45 bg-[#F7F4EC] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#081C15] hover:border-[#C59B40] transition-colors"
            >
              English Version
            </a>
          </div>
        </div>
      </section>

      <main className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-16">
          {/* Bahasa Indonesia */}
          <article id="id-policy" className="scroll-mt-28 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#081C15] border-b border-[#C59B40]/30 pb-3">
              Kebijakan Privasi (Bahasa Indonesia)
            </h2>

            <p className="text-base leading-relaxed text-[#2C3530]">
              Pengembang aplikasi{" "}
              <strong>Noor — Al-Qur&apos;an &amp; Ibadah</strong> (
              <code className="rounded bg-[#EFEAE0] px-1.5 py-0.5 text-xs">
                com.noor.muslim.app
              </code>
              ) berkomitmen menjaga dan menghormati privasi setiap pengguna.
              Kebijakan Privasi ini menjelaskan secara transparan bagaimana
              informasi diproses saat Anda menggunakan aplikasi Noor
              (&quot;Aplikasi&quot;).
            </p>

            <div className="rounded-2xl border border-[#C59B40]/40 bg-[#EFEAE0] p-5 text-sm sm:text-base leading-relaxed text-[#081C15]">
              <strong>Ringkasan Utama:</strong> Noor tidak mewajibkan
              pendaftaran akun atau login, tidak menampilkan iklan, dan tidak
              menjual data pengguna kepada pihak ketiga mana pun.
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                1. Data yang Diproses &amp; Tujuan Penggunaannya
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#2C3530]">
                <li>
                  <strong>Data Lokasi (Perkiraan &amp; Presisi / GPS):</strong>{" "}
                  Digunakan semata-mata untuk menghitung jadwal sholat harian
                  sesuai metode Kemenag RI, menentukan arah sudut Kiblat secara
                  akurat, dan menampilkan lokasi masjid terdekat di sekitar Anda.
                  Koordinat terakhir disimpan secara lokal di perangkat agar
                  jadwal sholat dan arah kiblat tetap berjalan saat offline.
                </li>
                <li>
                  <strong>Penyimpanan Lokal Perangkat (Offline-First):</strong>{" "}
                  Seluruh preferensi ibadah Anda — termasuk pengaturan suara
                  adzan, penanda terakhir baca Al-Qur&apos;an, target khatam
                  harian, catatan puasa Ramadhan/Qadha/Fidyah, koleksi hadits
                  tersimpan, tasbih digital, serta riwayat percakapan NISA —
                  disimpan secara lokal di penyimpanan internal perangkat Anda
                  sendiri.
                </li>
                <li>
                  <strong>
                    Interaksi Asisten NISA AI (Opsional &amp; Memerlukan
                    Internet):
                  </strong>{" "}
                  Apabila Anda secara sadar mengirimkan pertanyaan melalui fitur
                  NISA AI, hanya teks pertanyaan/percakapan tersebut yang
                  dikirimkan melalui koneksi terenkripsi (HTTPS) ke penyedia
                  layanan API AI pihak ketiga (OpenRouter — Google Gemini /
                  OpenAI) untuk menghasilkan jawaban edukatif. Kami tidak
                  mengirimkan nama, nomor telepon, atau lokasi GPS Anda ke
                  penyedia AI. Harap jangan memasukkan informasi pribadi
                  sensitif di kolom percakapan NISA.
                </li>
                <li>
                  <strong>
                    Izin Alarm Presisi, Notifikasi &amp; Layanan Latar Belakang:
                  </strong>{" "}
                  Digunakan khusus untuk membunyikan adzan tepat waktu, Alarm
                  Bangun Sahur, Peringatan Imsak, menampilkan pemutar audio
                  Murottal di panel notifikasi, serta memperbarui Widget Layar
                  Utama Android.
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                2. Layanan Pihak Ketiga yang Diakses Aplikasi
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Ketika perangkat terhubung ke internet, Aplikasi dapat
                menghubungi layanan publik berikut hanya untuk mengambil data
                ibadah atau memproses permintaan yang Anda picu:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base leading-relaxed text-[#2C3530]">
                <li>
                  <strong>LPMQ Kementerian Agama RI &amp; Quran.com API v4:</strong>{" "}
                  Pengambilan teks Al-Qur&apos;an, pewarnaan tajwid, dan
                  streaming audio murottal.
                </li>
                <li>
                  <strong>Aladhan, EQuran.id &amp; OpenStreetMap:</strong>{" "}
                  Pembaruan jadwal sholat, jadwal imsakiyah, dan pencarian masjid
                  terdekat.
                </li>
                <li>
                  <strong>OpenRouter (Google Gemini / OpenAI):</strong>{" "}
                  Pemrosesan teks khusus ketika Anda menggunakan asisten
                  tanya-jawab Islami NISA AI.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                3. Iklan, Pelacakan &amp; Berbagi Data
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Aplikasi ini <strong>tidak memuat SDK iklan</strong>, tidak
                melakukan pelacakan perilaku lintas aplikasi (
                <em>cross-app tracking</em>), dan{" "}
                <strong>tidak menjual, menyewakan, atau memperdagangkan</strong>{" "}
                data pengguna kepada pihak mana pun.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                4. Kontrol Pengguna &amp; Penghapusan Data
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Karena Noor tidak menyimpan profil Anda di server pengembang dan
                seluruh catatan disimpan secara lokal di perangkat Anda, Anda
                memiliki kendali penuh untuk:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base leading-relaxed text-[#2C3530]">
                <li>
                  Menghapus progres atau riwayat langsung melalui tombol
                  reset/hapus di dalam aplikasi.
                </li>
                <li>
                  Menghapus seluruh data secara permanen melalui menu Android{" "}
                  <em>Pengaturan → Aplikasi → Noor → Hapus Data</em> atau dengan
                  mencopot pemasangan (<em>uninstall</em>) Aplikasi.
                </li>
                <li>
                  Menonaktifkan izin Lokasi, Notifikasi, atau Alarm kapan saja
                  melalui Pengaturan Android.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                5. Privasi Anak-Anak
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Noor dirancang sebagai aplikasi panduan ibadah untuk keluarga
                Muslim secara umum dan tidak secara sengaja mengumpulkan
                informasi pribadi yang dapat mengidentifikasi anak-anak di bawah
                umur.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                6. Perubahan Kebijakan &amp; Kontak Pengembang
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Kebijakan Privasi ini dapat diperbarui sewaktu-waktu seiring
                pembaruan fitur Aplikasi. Tanggal pembaruan terbaru akan selalu
                dicantumkan di bagian atas halaman ini. Jika Anda memiliki
                pertanyaan mengenai privasi atau permintaan terkait data, hubungi
                kami melalui:
              </p>
              <p className="text-sm sm:text-base">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:bramastyo.kusumo@gmail.com"
                  className="text-[#8E6F2B] underline underline-offset-4 hover:text-[#081C15]"
                >
                  bramastyo.kusumo@gmail.com
                </a>
              </p>
            </div>
          </article>

          {/* English Version */}
          <article id="en-policy" className="scroll-mt-28 space-y-6 pt-8 border-t border-[#C59B40]/35">
            <h2 className="font-serif text-3xl font-semibold text-[#081C15] border-b border-[#C59B40]/30 pb-3">
              Privacy Policy (English)
            </h2>

            <p className="text-base leading-relaxed text-[#2C3530]">
              The developer of{" "}
              <strong>Noor — Al-Qur&apos;an &amp; Ibadah</strong> (
              <code className="rounded bg-[#EFEAE0] px-1.5 py-0.5 text-xs">
                com.noor.muslim.app
              </code>
              ) respects your privacy. This Privacy Policy explains how
              information is handled when you use the Noor mobile application
              (&quot;App&quot;).
            </p>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                1. Information Processed &amp; Purpose
              </h3>
              <ul className="list-disc pl-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#2C3530]">
                <li>
                  <strong>Location Data (Approximate &amp; Precise):</strong>{" "}
                  Accessed solely on-device and when explicitly needed to
                  compute accurate local prayer times, Qibla compass bearing,
                  and nearby mosques. Your last known city/coordinates are
                  cached locally on your device so core prayer and Qibla
                  features remain functional offline.
                </li>
                <li>
                  <strong>
                    Local On-Device Storage (No Account Required):
                  </strong>{" "}
                  Noor does not require user registration or login. Bookmarks,
                  Khatam progress, Ramadan fasting/Qadha/Fidyah records, Adzan
                  preferences, saved Hadiths, and NISA chat sessions are stored
                  strictly on your local device.
                </li>
                <li>
                  <strong>Optional NISA AI Assistant:</strong> When you
                  consciously submit a prompt to NISA AI while online, only the
                  prompt text is transmitted securely over HTTPS to our
                  third-party LLM gateway (OpenRouter — Google Gemini / OpenAI)
                  to generate an educational Islamic response. No account
                  profile or personal identifiers are attached. Please avoid
                  entering sensitive personal data into the chat.
                </li>
                <li>
                  <strong>
                    Alarms, Notifications &amp; Background Audio:
                  </strong>{" "}
                  Used exclusively to trigger scheduled Adzan, Sahur, and Imsak
                  alerts, control background Quran Murottal media playback, and
                  refresh Android Home Screen Widgets.
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                2. Third-Party Services
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                When online, the App communicates only with the service
                endpoints required for religious content and functionality:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base leading-relaxed text-[#2C3530]">
                <li>
                  LPMQ Ministry of Religious Affairs Indonesia (Kemenag RI)
                  &amp; Quran.com API v4 (Quran script, Tajweed, audio
                  recitation).
                </li>
                <li>
                  Aladhan API, EQuran.id &amp; OpenStreetMap (prayer schedules,
                  Imsakiyah, nearby mosques).
                </li>
                <li>
                  OpenRouter (Google Gemini / OpenAI) strictly for
                  user-initiated NISA AI queries.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                3. No Ads, No Tracking &amp; No Data Selling
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Noor contains no third-party advertising SDKs and never sells,
                rents, or trades user data.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                4. Data Retention &amp; Deletion
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Because personal app preferences and ibadah logs reside locally
                on your device, you can delete all data anytime using in-app
                reset options, clearing Android app storage, or uninstalling the
                App.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                5. Children&apos;s Privacy
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                Noor is a general Muslim worship companion and does not
                knowingly collect personally identifiable information from
                children.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-semibold text-[#081C15]">
                6. Contact Information
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2C3530]">
                For privacy inquiries or data questions, contact:{" "}
                <a
                  href="mailto:bramastyo.kusumo@gmail.com"
                  className="text-[#8E6F2B] underline underline-offset-4 hover:text-[#081C15]"
                >
                  bramastyo.kusumo@gmail.com
                </a>
              </p>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
