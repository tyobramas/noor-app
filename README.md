# Noor Official Landing Page & Privacy Policy (`noor-web`)

Website statis resmi untuk aplikasi **Noor — Al-Qur'an & Ibadah** (`com.noor.muslim.app`):
- `index.html` — Landing page utama Noor
- `privacy.html` — Kebijakan Privasi resmi (Bahasa Indonesia + English) untuk Google Play Console & in-app link
- `terms.html` — Sumber rujukan (LPMQ Kemenag RI, Kutubut Tis'ah), disclaimer NISA AI & kalkulator syariah

Folder ini **tidak memengaruhi ukuran APK/AAB Flutter** (`0 byte` tambahan) karena tidak terdaftar pada `pubspec.yaml`, dan di-push ke root repositori `https://github.com/tyobramas/noor-app`.

## Cara Deploy Gratis dengan HTTPS (Siap Pakai untuk Play Console)

### Opsi 1: GitHub Pages (Langsung dari Repo Ini)
1. Buka repositori `https://github.com/tyobramas/noor-app` di GitHub.
2. Masuk ke **Settings → Pages → Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)` → klik **Save**.
3. Tunggu 1–2 menit, website aktif dengan SSL HTTPS resmi:
   - Landing page: `https://tyobramas.github.io/noor-app/`
   - Privacy Policy URL (Google Play Console): **`https://tyobramas.github.io/noor-app/privacy.html`**
   - Sumber & Disclaimer: `https://tyobramas.github.io/noor-app/terms.html`

### Opsi 2: Vercel / Cloudflare Pages
1. Buka [vercel.com](https://vercel.com) atau [dash.cloudflare.com](https://dash.cloudflare.com) → import repositori `tyobramas/noor-app`.
2. Biarkan Root Directory default (`/`) dan Build Command kosong (**None**).
3. Deploy selesai dalam hitungan detik dengan SSL HTTPS resmi.
