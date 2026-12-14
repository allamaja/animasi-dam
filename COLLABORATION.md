# Kolaborasi MARKOM

Satu kit resmi per versi. Download dan ekstrak menjadi salinan lokal terpisah. Jangan mengedit folder kode yang sama bersama-sama melalui sinkronisasi Drive. Satu penulis per checkout; catat partner, versi kit, perubahan dan hasil QC sebelum handoff.

Master umum V2.2 dan Roudhotul V2 menjadi baseline. Buat slug partner baru dan jangan mengubah konfigurasi/aset lama. Output selalu versi baru. Simpan file yang disetujui sebelumnya. PIC memeriksa transaksi, audio dan publikasi; perubahan source umum dikaji pengelola master.

Untuk Git: gunakan branch `partner/<slug>` atau `fix/<topik>`, lakukan commit terbatas lalu review/PR ke main. Jangan force push main, ubah visibility public, atau memasukkan token. `.gitignore` mengecualikan video besar, render, cache, node_modules, setting pribadi dan sesi AI. Git memuat kode/config/docs, logo, font, screenshot dan manifest. Media dipulihkan dari ZIP versi sama mengikuti docs/ASSET_RESTORE.md. Tanpa LFS. Lindungi main melalui aturan repo saat organisasi yang berwenang menyediakan repo; perlindungan server belum dikonfigurasi.

Repo yang secara eksplisit ditentukan pengguna: https://github.com/allamaja/animasi-dam. Repo awalnya PUBLIC dan hanya berisi README awal; visibilitas diubah ke PRIVATE dan diverifikasi sebelum source perusahaan dikirim. Riwayat initial commit dipertahankan melalui merge, tanpa force push. Tag kit-v1.0.0 menyimpan source pembekuan ZIP. Gunakan branch terpisah dan PR untuk perubahan berikutnya. Autentikasi gh saat publikasi sudah valid; jangan menyalin token atau konfigurasi akun ke proyek.

Folder Drive baru dibatasi pemilik akun terhubung; admin dapat memberi akses hanya pada anggota berwenang setelah daftar penerima tersedia. Tidak ada tautan anyone/domain atau perubahan izin otomatis. Jangan upload data jamaah, KTP, bukti bayar, atau arsip pribadi. Lihat docs/DISTRIBUTION.md.

## Perubahan akses — 14 Desember 2026
Instruksi pengguna terbaru secara eksplisit membuka akses agar tim tidak perlu undangan collaborator. GitHub allamaja/animasi-dam sudah PUBLIC dan terverifikasi. Ini menggantikan aturan PRIVATE sebelumnya; jangan mengembalikan status tanpa instruksi baru. Target Drive adalah siapa pun dengan tautan sebagai Viewer, bukan Editor. Status Drive harus dibaca ulang sebelum dinyatakan terbuka. Tidak ada perubahan kreatif, ZIP rilis, atau output approved.
