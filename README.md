# EcoSort AI — Paket Deploy Vercel (Aman dengan Serverless Proxy)

Folder ini berisi hasil build produksi **Flutter Web** (`public/`) dan **Vercel Serverless Function** (`api/gemini.js`) agar **EcoSort AI** dapat di-hosting secara gratis di **Vercel** tanpa membocorkan API key ke browser.

## Arsitektur Keamanan
- Browser pengguna hanya memanggil `/api/gemini` pada domain Vercel milik Anda (tidak ada API key di kode JS).
- Fungsi server `api/gemini.js` membaca `process.env.GEMINI_API_KEY` dari **Vercel Environment Variables** lalu meneruskan permintaan ke Gemini REST API.

## Cara Deploy ke Vercel (Paling Mudah — Via GitHub)
1. Upload seluruh isi folder `deploy-vercel/` ini ke repositori GitHub baru (misal `ecosort-ai-web`).
2. Buka [vercel.com](https://vercel.com), login dengan GitHub, klik **Add New → Project**, lalu **Import** repositori `ecosort-ai-web`.
3. Pada bagian **Environment Variables**, tambahkan:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: *(tempel API key Gemini Anda dari akun Gmail pribadi)*
4. Biarkan Framework Preset pada **Other** (Vercel otomatis membaca `vercel.json` dan `public/`), lalu klik **Deploy**.
5. Tunggu ~10 detik — aplikasi **EcoSort AI** langsung live dengan HTTPS!

## Cara Memperbarui Web Jika Mengedit Kode Flutter
```powershell
cd "..\kode"
flutter build web --release --dart-define=GEMINI_PROXY_URL=/api/gemini
```
Lalu salin isi `kode/build/web/` ke `deploy-vercel/public/` dan push ulang ke GitHub.
