# Noor Official Web (`noor-web`) — Next.js 15 + Framer Motion

Website resmi **Noor — Al-Qur'an & Ibadah** (`com.noor.muslim.app`) dibangun dengan **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, dan **Framer Motion** (`useScroll`, `useTransform`, shrink navigation, sticky scrollytelling, serta horizontal & landscape parallax).

## Halaman
- `/` — Landing page editorial mewah Noor
- `/privacy/` — Kebijakan Privasi dwibahasa (Bahasa Indonesia & English) untuk Google Play Console
- `/terms/` — Sumber rujukan (LPMQ Kemenag RI, Kutubut Tis'ah) & disclaimer NISA AI / kalkulator syariah

## Pengembangan Lokal
```bash
npm install
npm run dev
```

## Deploy

### Opsi 1: Vercel (Direkomendasikan untuk Next.js)
1. Buka [vercel.com](https://vercel.com) → import repositori `tyobramas/noor-app`.
2. Klik **Deploy** (Next.js App Router & static assets langsung terdeteksi otomatis).
3. Privacy Policy URL siap pakai untuk Google Play Console:
   `https://<nama-project>.vercel.app/privacy/`

### Opsi 2: GitHub Pages (Otomatis via GitHub Actions)
Repositori ini menyertakan `.github/workflows/deploy.yml` yang mengekspor build statis dengan `NEXT_PUBLIC_BASE_PATH=/noor-app`:
1. Buka **Settings → Pages** di `https://github.com/tyobramas/noor-app`.
2. Ubah **Source** menjadi **GitHub Actions**.
3. Setelah workflow selesai, website aktif di:
   - Beranda: `https://tyobramas.github.io/noor-app/`
   - Privacy Policy URL (Google Play Console): **`https://tyobramas.github.io/noor-app/privacy/`**
   - Sumber & Disclaimer: `https://tyobramas.github.io/noor-app/terms/`
