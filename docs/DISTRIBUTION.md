# Distribusi terbatas

Folder Drive: https://drive.google.com/drive/folders/1sbHfpK1Ze81H9euY0eBXC7JzzK5Oy80k

01_MASTER_PRODUCTION: ZIP 1.0.0 + SHA256, QUICK_START, AGENTS, VERSION, CHANGELOG dan laporan rilis.
02_SHARED_ASSETS: manifest/panduan restore; aset bersama lengkap sudah di ZIP agar tidak mengunduh duplikat.
03_PARTNERS: template dan catatan referensi; konfigurasi/aset partner lengkap di ZIP.
04_APPROVED_OUTPUT: GENERAL/V2.2 dan ROUDHOTUL_AALAMIIN/V2, termasuk QC historis. Nama folder mengacu lineage approved proyek, bukan sign-off publikasi baru.
05_ARCHIVE: tempat arsip versi berikutnya, tidak menggandakan backup lokal atau media lama tanpa kebutuhan.

Folder baru dibuat di akun Drive yang terhubung. Readback awal shared=false kemudian mendeteksi inherited anyone:writer. Dua unggahan awal dipindahkan ke Trash. Pengguna kemudian membatasi akses; readback ulang root, master dan kedua folder output shared=false hanya owner. Tidak menambah anggota atau izin publik. Admin dapat menetapkan anggota MARKOM berwenang melalui daftar penerima yang disetujui. Jangan gunakan folder sinkron ini sebagai checkout bersama.

Fallback manual bila unggah konektor tidak berhasil: buka folder di atas (atau buat struktur identik pada Drive organisasi berwenang), unggah release/DAM_Haji_2027_Production_Kit_V1.0.zip dan file pendamping ke 01_MASTER_PRODUCTION. Unggah output/DAM_HAJI_2027_MASTER_V2.2.mp4 ke 04_APPROVED_OUTPUT/GENERAL/V2.2 serta output/roudhotul-aalamiin/DAM_HAJI_2027_ROUDHOTUL_AALAMIIN_V2.mp4 ke ROUDHOTUL_AALAMIIN/V2; sertakan QC. Selalu simpan versi sebelumnya, periksa ukuran/hash, jangan membuat tautan publik. Status upload aktual dicatat terpisah dalam release/DISTRIBUTION_RECEIPT.json.

GitHub yang ditentukan pengguna: https://github.com/allamaja/animasi-dam, telah diverifikasi PRIVATE sebelum pengiriman source. Riwayat awal dipertahankan. Tag kit-v1.0.0 sesuai source saat ZIP 1.0.0 dibekukan; status blocker GitHub pada dokumen dalam ZIP menggambarkan saat pembekuan, sebelum pengguna memberikan repo ini. Lihat informasi publikasi terbaru di repo dan release/DISTRIBUTION_RECEIPT.json.
