# DAM Haji 2027 — Kit Produksi MARKOM

Kit 1.0.0 menyiapkan video umum V2.2 dan edisi KBIH dari proyek yang sama. Desain dan footage lama dipertahankan. Baca QUICK_START.md untuk langkah ringkas. Tim boleh memakai Codex, Claude Code, Antigravity, Cursor, atau terminal biasa.

## Mulai dari paket
1. Unduh ZIP versi resmi dari 01_MASTER_PRODUCTION pada folder Drive DAM Haji 2027 MARKOM. Lihat docs/DISTRIBUTION.md untuk tautan dan struktur.
2. Klik kanan ZIP → Extract All. Kerjakan salinan lokal mandiri, misalnya folder Dokumen; jangan bekerja langsung pada folder sumber tersinkron bersama. Jangan membuka ZIP seolah folder biasa.
3. Buka folder hasil ekstrak yang berisi package.json pada alat AI pilihan. Berikan docs/AI_PRODUCTION_PROMPT.md dan minta AI membaca AGENTS.md. Percakapan Claude lama tidak diperlukan.
4. Pasang Node.js 24 (npm ikut terpasang), Python 3.12, dan FFmpeg + ffprobe pada PATH. Tutup/buka terminal setelah instalasi. Paket ASR di requirements.txt bersifat opsional, bukan syarat render. Render perlu libx264, AAC dan filter loudnorm. Browser Chrome Headless Shell dapat diunduh Remotion saat pertama dipakai; perlu internet untuk npm dan unduhan browser.
5. Buka terminal pada folder proyek. Jalankan satu per satu:

```text
node --version
python --version
ffmpeg -version
ffprobe -version
npm ci
npm run check
```

Versi dependensi mengikuti package-lock.json; jangan upgrade massal. Windows diuji; macOS/Linux gunakan python3 bila perintah python tidak tersedia (ubah pemanggilan pada scripts lokal atau gunakan alias yang sesuai). Rekomendasi praktis: RAM 16 GB, CPU 4 core, ruang kosong 5 GB; 8 GB mungkin perlu menurunkan concurrency ke 2 pada tools/production.py. Ini rekomendasi, bukan hasil benchmark minimum. Mesin uji menggunakan Node 24.15.0, npm 11.12.1, Python 3.12, FFmpeg 9.1.

## Membuat edisi KBIH
6. Buat folder partners/nama-kbih. Salin partners/_template/config.example.json ke folder itu dan ubah namanya menjadi partner.json. Isi slug, nama resmi, logo, scene01, cues, positions dan output. Minta AI membantu mengisi JSON. Jangan mengubah rekening atau informasi pembayaran. Lihat README di template untuk arti pengaturan.
7. Letakkan logo resmi dan opening Flow asli di folder partner. Gunakan docs/FLOW_OPENING_PROMPT.md. Gunakan presenter approved dan Aoede Kustom pada akun Flow yang berwenang. Akun, preset suara dan riwayat Flow tidak ikut ZIP. Periksa dialog lengkap, pelafalan, posisi wajah/tangan, durasi nyata dan jeda sebelum mengatur trim serta grafis. Jangan memaksa semua opening menjadi 15 detik.
8. Jalankan validasi dan preview:

```text
npm run validate:partner -- nama-kbih
npm run preview:partner -- nama-kbih
npm run render:partner -- nama-kbih
```

Preview hanya 8 detik awal, resolusi rendah, TANPA AUDIO. Ini pemeriksaan komposisi, bukan video publikasi. Periksa bagian lain dengan --frames; dengarkan hasil render penuh.

Contoh referensi yang sudah tersedia:

```text
npm run validate:partner -- roudhotul-aalamiin v2
npm run preview:partner -- roudhotul-aalamiin v2
npm run render:partner -- roudhotul-aalamiin v2
npm run render:general
```

Roudhotul V2 harus memakai argumen v2. Tanpa v2 memilih V1 historis. Video umum tetap Master; partner memakai Partner. `npm run studio` membuka pratinjau interaktif; untuk partner jalankan `npm run prepare:partner -- nama-kbih`, lalu gunakan props dari work/props_nama-kbih.json pada komposisi Partner, atau gunakan CLI preview di atas.

9. Hasil baru ada di output/general/ atau output/<slug>/ (atau output.directory yang ditetapkan). Nama berisi waktu dan tidak menimpa video lama. Render penuh mencakup audio native dan SFX; work/ hanya perantara. Output referensi lama di folder Drive 04_APPROVED_OUTPUT; ZIP kit tidak menggandakan video final tersebut.
10. Tonton video penuh dengan suara, cek keterbacaan di ponsel, logo tidak gepeng, wajah/tangan bebas, nominal/rekening/tautan persis, audio tidak terpotong, dan konfirmasi berlaku untuk teller maupun transfer. Kirim ke PIC DAM untuk pemeriksaan transaksi dan kelayakan publikasi. Unggah MP4 yang disetujui ke subfolder output partner dengan versi baru; jangan menimpa file sebelumnya. Jangan membuat link publik atau mengubah izin organisasi.

## Batasan referensi yang wajib diketahui
Roudhotul V2 memakai opening 8 detik: kerja sama dengan LAZ Nurul Hayat terucap, tetapi kalimat terakhir tentang BSI tidak ada. Video dipertahankan; keterbatasan harus diputuskan PIC sebelum publikasi. Review pendengaran manusia dan izin penggunaan logo belum tercatat sebagai selesai. Bentuk asli form beresolusi rendah. Lihat docs/RELEASE_REPORT.md.

## Isi dan pemulihan aset
src/ komposisi bersama; raw/ footage utama; public/brand dan public/fonts aset render; partners/ konfigurasi/asal partner; brief/payment_facts.json fakta; tools/ perintah; docs/ panduan; handover/ catatan historis. public/raw dan public/partners adalah staging otomatis, tidak perlu disalin dua kali dalam kit. ASSET_MANIFEST.json memuat ukuran dan SHA256 setiap aset produksi.

Unduhan ZIP lengkap sudah menyertakan media. Checkout Git saja memerlukan pemulihan raw/*.mp4, partners/**/*.mp4 dan assets/reference/*.mp4 dari ZIP dengan versi sama. Lihat docs/ASSET_RESTORE.md. Jangan mengganti file hilang dengan video sembarang. COLLABORATION.md menjelaskan cabang dan penggabungan perubahan.

Kebutuhan wajib/opsional, akun Flow, kemampuan AI dan kompatibilitas: docs/CAPABILITY_MIGRATION.md. Pada Windows pilih folder ekstrak pendek untuk menghindari batas path browser.

Repositori source resmi yang ditentukan pengguna: https://github.com/allamaja/animasi-dam (PUBLIC, atas instruksi terbaru pengguna 14 Desember 2026). Tag kit-v1.0.0 menunjuk source persis saat ZIP 1.0.0 dibekukan; commit sesudahnya memuat integrasi riwayat dan informasi publikasi GitHub.
