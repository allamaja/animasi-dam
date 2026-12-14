# Kolaborasi MARKOM

Satu kit resmi per versi. Download dan ekstrak menjadi salinan lokal terpisah. Jangan mengedit folder kode yang sama bersama-sama melalui sinkronisasi Drive. Satu penulis per checkout; catat partner, versi kit, perubahan dan hasil QC sebelum handoff.

Master umum V2.2 dan Roudhotul V2 menjadi baseline. Buat slug partner baru dan jangan mengubah konfigurasi/aset lama. Output selalu versi baru. Simpan file yang disetujui sebelumnya. PIC memeriksa transaksi, audio dan publikasi; perubahan source umum dikaji pengelola master.

Untuk Git: gunakan branch `partner/<slug>` atau `fix/<topik>`, lakukan commit terbatas lalu review/PR ke main. Jangan force push main, ubah visibility public, atau memasukkan token. `.gitignore` mengecualikan video besar, render, cache, node_modules, setting pribadi dan sesi AI. Git memuat kode/config/docs, logo, font, screenshot dan manifest. Media dipulihkan dari ZIP versi sama mengikuti docs/ASSET_RESTORE.md. Tanpa LFS. Lindungi main melalui aturan repo saat organisasi yang berwenang menyediakan repo; perlindungan server belum dikonfigurasi.

GitHub remote belum dibuat: CLI terautentikasi allamaja mempunyai token tidak valid; konektor tidak menemukan organisasi atau repo sesuai. Tidak ada izin menyimpan proyek perusahaan di akun pribadi yang diasumsikan. Repo lokal dan tag tersedia. Sesudah pengelola menentukan organisasi/repo PRIVATE dan autentikasi valid, tambahkan remote organisasi, periksa visibility private, push branch/tag dan review akses. Jangan membagikan credential antaranggota.

Folder Drive baru dibatasi pemilik akun terhubung; admin dapat memberi akses hanya pada anggota berwenang setelah daftar penerima tersedia. Tidak ada tautan anyone/domain atau perubahan izin otomatis. Jangan upload data jamaah, KTP, bukti bayar, atau arsip pribadi. Lihat docs/DISTRIBUTION.md.
