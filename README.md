# Latoel Gemini Explainer — Skill Gemini Desktop + Remotion 4 (60 FPS)

Paket siap pakai untuk membuat video *faceless motion-graphic explainer* berbahasa Indonesia (`9:16`, `1:1`, atau `16:9` @ **60 fps**) menggunakan **Gemini Desktop** dan **Remotion 4** — mulai dari ide mentah sampai render MP4 di PowerShell.

## Fitur Utama
- **Stage -1 Intake Checklist:** otomatis menanyakan topik (tawarkan 3 ide jika belum ada), target durasi, rasio video, folder proyek baru, status VO (*sudah ada* atau *dibuatkan* cewek/cowok), aset tambahan otomatis, dan tema warna.
- **Sistem Tema Warna Dark Studio:** mendukung 5 preset (`obsidian-gold`, `forest-mint`, `charcoal-coral`, `plum-lavender`, `midnight-cyan`) maupun 2 warna kustom.
- **Template Remotion 4 Bersih:** langsung siap jalan setelah `npm install` (lengkap dengan contoh uji coba 5 detik `FE-contoh-awal`).
- **Skrip Cek Laptop:** `Cek_Syarat_Laptop.ps1` untuk memastikan Node.js, npm, dan Google Chrome/Edge siap dipakai.

## Struktur Repositori
```text
├── skill/buat-video-explainer/SKILL.md   # Skill siap pasang di Gemini Desktop
├── template-remotion/                    # Template proyek Remotion 4 bersih
├── contoh-video-cara-install/            # Contoh proyek video tutorial (9:16, 60 fps)
├── Cek_Syarat_Laptop.ps1                 # Cek cepat Node.js, npm, Chrome, ffmpeg
├── PETUNJUK_INSTALL_DI_KOMPUTER_LAIN.md  # Panduan instalasi lengkap step-by-step
├── LICENSE                               # Lisensi MIT
└── .gitignore
```

## Cara Pakai Singkat
1. Install **Node.js (LTS)** dan **Google Chrome** di Windows 10/11.
2. Jalankan `.\Cek_Syarat_Laptop.ps1` di PowerShell untuk memastikan semuanya siap.
3. Pasang skill di **Gemini Desktop** → **Skills Manager** → buat skill bernama **`buat-video-explainer`**, lalu tempel isi `skill/buat-video-explainer/SKILL.md`.
4. Salin isi `template-remotion/` ke folder kerja baru (misal `D:\Video`), lalu jalankan:
   ```powershell
   cd "D:\Video"
   npm install
   npm run studio
   ```
5. Untuk membuat video baru dari nol, hubungkan folder kerja ke Gemini Desktop lalu panggil:
   ```text
   @buat-video-explainer buat video baru
   ```

Panduan instalasi lengkap tersedia di [`PETUNJUK_INSTALL_DI_KOMPUTER_LAIN.md`](PETUNJUK_INSTALL_DI_KOMPUTER_LAIN.md).

## Video Tutorial & Paket ZIP
File video tutorial (`cara-install-bve.mp4`) dan arsip siap kirim (`Paket-Buat-Video-Explainer.zip`) dapat diunggah di tab **Releases** atau langsung diseret (*drag-and-drop*) ke halaman README ini agar tampil sebagai player video.

## Lisensi
Rilis di bawah lisensi [MIT](LICENSE) — bebas digunakan, dimodifikasi, dan dibagikan kembali.
