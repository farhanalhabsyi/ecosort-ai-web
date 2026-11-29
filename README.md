# 🌿 EcoSort AI

**Asisten Pemilah Sampah, Daur Ulang & Konsultan Lingkungan Berbasis Gemini AI**

![Flutter Web](https://img.shields.io/badge/Flutter-Web-02569B?style=for-the-badge&logo=flutter&logoColor=white)
![Gemini API](https://img.shields.io/badge/Google%20Gemini-REST%20API-00E68A?style=for-the-badge&logo=googlegemini&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**EcoSort AI** adalah aplikasi peduli lingkungan bergaya *Dark Neon Eco-Tech* yang membantu pengguna mengidentifikasi kategori sampah (*Organik, Anorganik, B3, Residu*), memahami langkah pemilahan yang aman, menemukan ide kerajinan daur ulang (*upcycling*), serta berkonsultasi mengenai pengelolaan limbah rumah tangga secara interaktif.

---

## ✨ Fitur Utama

- **♻️ Pemilah Sampah Pintar (Prompt Tunggal)**
  - Deteksi kategori sampah & warna tempat sampah sesuai pedoman pengelolaan sampah Indonesia.
  - 5 pilihan contoh cepat (*Botol Plastik PET, Baterai Bekas, Kulit Buah & Sayur, Kardus Paket, Minyak Jelantah*).
  - 3 mode analisis adaptif: **Ringkas** (`temp: 0.3`), **Lengkap** (`temp: 0.5`), dan **Kreasi DIY** (`temp: 0.8`).
  - Tombol **Salin** dan **Bagikan Panduan** siap tempel ke WhatsApp atau media sosial.
- **💬 Neural Eco Chat (Percakapan Multi-Giliran)**
  - Konsultan pengelolaan sampah & gaya hidup berkelanjutan yang mengingat konteks percakapan sebelumnya.
  - Kartu saran pertanyaan cepat, tombol **Salin**, dan tombol **Baru** untuk mereset sesi.
- **🗂️ Arsip Riwayat Lokal**
  - Setiap hasil analisis tersimpan otomatis di perangkat pengguna menggunakan penyimpanan lokal (*local storage*).
  - Dilengkapi indikator warna mode, tampilan detail, salin hasil, dan hapus satuan/semua.
- **🛡️ Ketahanan Error & Auto-Retry**
  - Percobaan ulang otomatis hingga 3 kali (*exponential backoff* 2, 4, 8 detik) untuk kode `429` dan `503`.
  - Pesan galat berbahasa Indonesia yang jelas untuk kondisi offline maupun batas kuota.

---

## 🏗️ Arsitektur & Keamanan

Aplikasi ini menggunakan arsitektur **Serverless Proxy** di Vercel agar API key tetap rahasia di sisi server:

```text
Browser (Flutter Web) ──POST──▶ Vercel Serverless (/api/gemini) ──POST + API Key──▶ Google Gemini API
```

- Kode frontend tidak menyimpan API key sama sekali.
- `api/gemini.js` membaca `GEMINI_API_KEY` dari *Vercel Environment Variables* secara aman.

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** Flutter Web (Material 3, Dark Neon Eco-Tech UI, `flutter_markdown_plus`, `shared_preferences`)
- **AI Engine:** Google Gemini REST API (`gemini-3.5-flash-lite`) via paket `http`
- **Backend Proxy & Hosting:** Vercel Serverless Functions (`Node.js`)

---

## 🚀 Konfigurasi Environment (Vercel)

Jika ingin menjalankan *fork* proyek ini di Vercel:
1. Import repositori ini ke [Vercel](https://vercel.com) dengan Framework Preset **Other**.
2. Tambahkan Environment Variable pada pengaturan proyek:
   - `GEMINI_API_KEY` = API key Google AI Studio Anda.
3. Klik **Deploy**.

---

## 👨‍💻 Pengembang

**M Farhan Alhabsyi**  
Program Studi S1 Informatika — Fakultas Teknik dan Ilmu Komputer  
Universitas Teknokrat Indonesia
