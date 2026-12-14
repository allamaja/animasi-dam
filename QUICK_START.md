# Edisi KBIH baru — langkah minimum

Gunakan ZIP kit 1.0.0; ekstrak ke folder lokal, lalu buka folder package.json di alat AI pilihan. Pasang Node 24, Python 3.12, FFmpeg/ffprobe pada PATH. Baca batasan dan laporan rilis sebelum publikasi.

1. Jalankan `npm ci` lalu `npm run check`.
2. Salin partners/_template/config.example.json menjadi partners/nama-kbih/partner.json.
3. Tambahkan logo.png dan scene01.mp4 asli di folder itu. Isi slug/nama/file, trim, cues, positions, output. Minta AI membaca AGENTS.md dan docs/AI_PRODUCTION_PROMPT.md. Jangan menyalin source project atau mengubah fakta pembayaran.
4. `npm run validate:partner -- nama-kbih`
5. `npm run preview:partner -- nama-kbih` (8 detik awal, senyap; atur ulang posisi berdasar footage).
6. `npm run render:partner -- nama-kbih`
7. Cari MP4 bertimestamp di output/nama-kbih/. Tonton dan dengarkan penuh; cek nominal, rekening, logo, URL, H+1 dan kontak. Minta pemeriksaan PIC lalu unggah versi baru ke Drive/04_APPROVED_OUTPUT/<partner>.

Contoh existing terbaru: ganti nama-kbih dengan `roudhotul-aalamiin v2`. Tanpa v2 memilih V1. Umum: `npm run render:general`.

Dialog opening baru wajib menyebut kerja sama dengan LAZ Nurul Hayat dan tata cara melalui BSI; gunakan docs/FLOW_OPENING_PROMPT.md. Durasi mengikuti dialog, sekitar 15 detik. Roudhotul V2 lama hanya 8 detik dan kehilangan kalimat terakhir BSI; jangan menganggap contoh dialog itu lengkap.
