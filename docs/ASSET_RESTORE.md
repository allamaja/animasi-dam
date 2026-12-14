# Pemulihan media untuk checkout Git

ZIP kit adalah sumber distribusi lengkap dan tidak memerlukan komputer asli. ASSET_MANIFEST.json mencatat setiap file aset yang dikirim, ukuran, SHA256 dan peran. Beberapa media besar tidak masuk Git: raw/*.mp4, partners/**/*.mp4, assets/reference/*.mp4. Logo dan screenshot kecil tetap di Git; tidak ada LFS.

1. Ambil ZIP dengan VERSION yang sama dengan tag Git. Unduh dari Drive/01_MASTER_PRODUCTION; cek SHA256 ZIP terhadap .sha256 yang disertakan.
2. Ekstrak ZIP ke folder terpisah. Salin folder raw/, file MP4 dalam partners/ dan referensi video assets/reference/ ke checkout dengan path sama. Jangan menimpa versi lain atau menggabungkan klip berbeda.
3. Jalankan `python tools/verify_manifest.py`, lalu `npm ci` dan `npm run check`. Manifest akan gagal jika ukuran/hash berbeda atau aset hilang.
4. Jalankan `npm run prepare:partner -- roudhotul-aalamiin v2` untuk staging. General juga distage otomatis saat render. public/raw/ dan public/partners/ tidak perlu diunduh terpisah.

ASSET_MANIFEST tidak memuat kredensial, hasil render, audio perantara atau salinan staged. Tools membangun ulang audio/SFX dari footage; font lokal dan lisensi OFL sudah tersedia. Preset Flow/akun/custom voice tidak dapat dipulihkan dari Git atau ZIP; bukan syarat render footage existing.
