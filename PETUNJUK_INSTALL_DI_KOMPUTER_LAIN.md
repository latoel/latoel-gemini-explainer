# Paket Portable `buat-video-explainer` (Remotion 4 · 60 FPS)

Paket ini berisi semua yang dibutuhkan untuk memasang dan menjalankan skill **`buat-video-explainer`** di komputer/laptop lain agar bisa membuat dan merender video motion-graphic baru dari nol.

## Isi Paket
- `skill\buat-video-explainer\SKILL.md` — file skill Gemini lengkap (sudah dilengkapi **Stage -1 Intake**: cek topik, durasi, rasio, folder proyek baru, status VO cewek/cowok, aset tambahan otomatis, dan tema warna).
- `template-remotion\` — template proyek Remotion 4 bersih (termasuk komposisi uji coba 5 detik `FE-contoh-awal`).
- `Cek_Syarat_Laptop.ps1` — skrip cek cepat Node.js, npm, Chrome, dan ffmpeg.
- `PETUNJUK_INSTALL_DI_KOMPUTER_LAIN.md` — panduan ini.

---

## Langkah 1 — Siapkan Software di Komputer Lain (Cukup Sekali)
1. Install **Node.js (versi LTS)** dari `https://nodejs.org` (klik *Next* sampai selesai).
2. Pastikan **Google Chrome** sudah terpasang di `C:\Program Files\Google\Chrome\Application\chrome.exe`.
3. Cek dengan menjalankan `Cek_Syarat_Laptop.ps1` di PowerShell (atau buka PowerShell lalu ketik):
   ```powershell
   node -v
   npm -v
   Test-Path "C:\Program Files\Google\Chrome\Application\chrome.exe"
   ```
   *(Harus muncul nomor versi Node/npm dan tulisan `True`.)*

---

## Langkah 2 — Pasang Skill `buat-video-explainer` di Akun Gemini Komputer Lain
1. Buka Gemini di akun anak / komputer lain.
2. Masuk ke menu **Skills / Skills Manager** → pilih **Buat Skill Baru / Import Skill**.
3. Beri nama persis: **`buat-video-explainer`** (huruf kecil semua).
4. Buka file **`skill\buat-video-explainer\SKILL.md`** dengan Notepad, salin seluruh isinya, lalu tempel ke editor skill dan klik **Simpan**.

---

## Langkah 3 — Siapkan Folder Proyek Baru & Test Render
1. Salin isi folder **`template-remotion\`** ke folder kerja baru, misalnya **`D:\Video`**.
2. Buka **PowerShell** di dalam folder **`D:\Video`**, lalu jalankan:
   ```powershell
   cd "D:\Video"
   npm install
   ```
   *(Tunggu 1–3 menit sampai selesai.)*
3. **Tes pratinjau** di browser:
   ```powershell
   npm run studio
   ```
   Buka `http://localhost:3000`. Jika video contoh 5 detik **`FE-contoh-awal`** muncul dan bergerak halus, artinya instalasi **100% berhasil**. Tekan `Ctrl + C` untuk menutup Studio.
4. **Tes render MP4**:
   ```powershell
   npx remotion render FE-contoh-awal out/contoh-awal.mp4 --codec=h264 --concurrency=4 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
   ```
   Hasilnya akan muncul di **`D:\Video\out\contoh-awal.mp4`**.

---

## Langkah 4 — Cara Membuat Video Baru dari Nol
1. Hubungkan folder kerja baru (misal `D:\Video\PromoKopi`) ke sesi Gemini.
2. Cukup panggil:
   ```text
   @buat-video-explainer buat video baru
   ```
3. Gemini otomatis menanyakan **Stage -1 Checklist**:
   - Topik (bisa minta dicarikan 3 ide jika belum ada)
   - Target durasi
   - Rasio (`9:16` / `1:1` / `16:9`)
   - Folder proyek baru (contoh: `D:\Video\PromoKopi`)
   - Status Voice-Over (sudah punya / **minta dibuatkan**: cewek atau cowok + gaya suara)
   - Aset tambahan (pakai aset sendiri atau **dicarikan otomatis**)
   - Pilihan tema warna
4. Setelah file proyek selesai dibuat oleh Gemini, jalankan di **PowerShell** di dalam folder proyek:
   ```powershell
   npm install
   npm run studio
   npx remotion render ID_KOMPOSISI out/nama-video.mp4 --codec=h264 --concurrency=4 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
   ```

---

### Solusi Cepat Jika Terjadi Kendala
- **`npm` tidak dikenali:** tutup dan buka ulang PowerShell setelah selesai install Node.js.
- **Error browser tidak ditemukan:** tambahkan `--browser-executable="C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"` jika memakai Edge.
- **Render terasa lambat:** turunkan `--concurrency=2` jika RAM laptop 8 GB, atau naikkan ke `--concurrency=6` jika RAM 16 GB ke atas.
