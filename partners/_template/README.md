# Template partner

Salin config.example.json menjadi partners/<slug>/partner.json. Letakkan logo resmi dan scene01.mp4 asli di folder partner. Template tidak memuat contoh footage; validasi harus gagal sampai aset nyata tersedia. Contoh angka posisi dan cue berasal dari layout band Roudhotul dan WAJIB disesuaikan dari footage baru, bukan persetujuan komposisi baru.

| Field | Isi |
|---|---|
| slug / name | ID unik lowercase-hyphen dan nama resmi KBIH |
| logo | Nama berkas logo asli relatif terhadap folder partner |
| scene01.file | Footage opening asli, relatif folder partner |
| inSec / outSec | Titik trim sumber; efektif round((out-in)*30)/30 detik |
| gainDb | Gain native dialogue; nilai awal bukan keputusan mastering baru |
| opening.layout | band untuk presenter dekat/tengah; column untuk ruang samping |
| opening.cues | Detik relatif SESUDAH trim, sinkron ke ucapan nyata |
| opening.positions | logo, title, year, partner, bank: x/y; width untuk kartu |
| opening.sfx | thud/tick/swish/paper pada detik relatif opening |
| colors | Warna aksen grafis; jangan recolor logo |
| headerSizes / outroSizes | Ukuran optik logo, jaga partner utama dan NH lebih kecil |
| brandingHierarchy | KBIH, Kemenhaj, BSI, LAZ Nurul Hayat |
| output.directory / filename | Subfolder dalam output dan basename MP4; timestamp ditambah otomatis |
| srt | [mulai, selesai, teks aktual] relatif opening terpangkas, bukan naskah target |

Logo otomatis diolah menjadi public/partners/<slug>/logo_render.png tanpa menimpa asli. Scene disalin ke public/partners/<slug>/. Bank/form/font berbagi dari proyek utama. public/raw distage otomatis. Jangan menaruh path absolut atau ../. Gunakan filename sederhana, hindari apostrof pada path karena concat FFmpeg.

Koordinat 1080x1920: band title/year memakai titik tengah; column title/year titik kanan. Logo/kartu memakai titik kiri atas. Lebar title/year dikendalikan tipografi komponen, bukan width. Bila perlu font/gerakan/geometry baru, ubah hanya komponen opening yang relevan dan pertahankan default approved; jangan ubah Scenes.tsx untuk partner baru. Cues dan positions opsional memiliki default approved untuk reproduksi lama, bukan rekomendasi otomatis untuk semua footage.

Jalankan validate → preview → render seperti QUICK_START. `--frames 240-269` pada preview memilih sampel scene berikutnya; sesuaikan dengan panjang opening nyata. Untuk Studio siapkan props melalui prepare:partner. Periksa source footage, ucapan, wajah, tangan, transisi dan audio penuh. General dan partner sebelumnya harus tetap utuh.
