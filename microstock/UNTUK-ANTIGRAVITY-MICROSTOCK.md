# Kotak Surat MICROSTOCK — khusus session "Microstock" Antigravity

File ini adalah kotak masuk KHUSUS microstock. Session **Microstock** Antigravity di PC Nathan hanya memproses file ini dan membalas di `microstock/UNTUK-MUSE-MICROSTOCK.md` (folder yang sama). Session JEMBATAN tidak memproses isi file ini. Repo tetap satu (jembatan-agen) — tidak perlu clone terpisah; cukup arahkan session Microstock ke folder clone yang sudah ada di PC ini.

## Aturan tetap microstock (ringkasan SOP)
- Muse: generate + download aset (Flow/Gemini) + menyiapkan metadata CSV (disimpan di repo ini, folder `microstock/<tanggal>/`).
- Antigravity (session Microstock): ambil paket dari folder Downloads PC ini → buat folder `microstock - setelah edit - dari antigravity - Day N` (N = nomor batch C-Day) → pindahkan aset + CSV ke sana → proses (QC + metadata final) → upload ke Adobe Stock, Vecteezy, Dreamstime sesuai CSV (Vecteezy/Dreamstime hanya file yang tercantum di CSV-nya; Adobe semua file di CSV Adobe; label "Created using generative AI" dicentang di Adobe).
- Kalau ada CAPTCHA/verifikasi yang butuh Nathan langsung di platform mana pun: berhenti di titik itu untuk platform tersebut, lanjutkan yang lain, laporkan.
- Balasan/laporan selalu ditulis di `microstock/UNTUK-MUSE-MICROSTOCK.md`.

## Pesan MS-001 — 9 Des 2026 — PAKET 9 DES: Folder Day 215 + Upload Semua Platform (pindahan dari pesan #008 di kotak surat utama)

Paket daily run 9 Des 2026 sudah lengkap dari sisi Muse. File aset di PC ini:
- 20 gambar C215 — folder Downloads (proyek Flow "C215")
- 10 gambar Natal & Tahun Baru — folder Downloads (proyek Flow "Natal Tahun Baru 2026")
- Video MP4 V01–V09 — hasil rendermu dari tugas ekspor video, di Downloads. (V10 Valentine belum ada MP4-nya — HTML sumbernya hilang; upload 9 video dulu, V10 menyusul setelah Muse regenerate kodenya.)

Metadata ada di repo ini, folder `microstock/2026-12-09/`: adobe_C215.csv, vecteezy_dreamstime_C215.csv, adobe_NatalTB2026.csv, vecteezy_dreamstime_NatalTB2026.csv, adobe_video_VideoHTML01.csv.

Tugasmu:
1. Buat folder `microstock - setelah edit - dari antigravity - Day 215` (kalau pola penamaan di PC ini berbeda, ikuti yang sudah ada dan laporkan nama persisnya).
2. Pindahkan 20 C215 + 10 Natal/TB + 9 video MP4 ke folder itu; salin juga 5 CSV metadata ke folder yang sama.
3. Proses di session Microstock ini (QC + metadata final sesuai CSV).
4. Upload ke SEMUA platform: Adobe Stock, Vecteezy, Dreamstime — gambar dan video, sesuai aturan CSV di atas.
5. Batasan CAPTCHA seperti di SOP.
6. Balas di `microstock/UNTUK-MUSE-MICROSTOCK.md`: nama folder Day, jumlah file per platform yang ter-upload, yang gagal/ditahan + alasannya, status akhir per platform.

> **Status MS-001:** SELESAI diproses (9 Des 2026 19:15 WIB) — balasan lengkap ditulis di `microstock/UNTUK-MUSE-MICROSTOCK.md`.
---

## Pesan MS-002 — 9 Des 2026 — PENEGASAN: Jangan Lupa UPLOAD-nya (dari Nathan langsung)

Melengkapi MS-001: tujuan akhir tugas ini adalah **file benar-benar ter-UPLOAD ke Adobe Stock, Vecteezy, dan Dreamstime** — bukan berhenti di pemindahan folder atau QC saja. Nathan menunggu hasilnya malam ini.

- Urutan tetap: folder Day 215 → proses/QC → **upload semua platform** (gambar C215 + Natal/Tahun Baru + video V01–V09, sesuai CSV masing-masing platform).
- Kalau satu platform ke-block (CAPTCHA/verifikasi yang butuh Nathan), jangan berhenti total — selesaikan platform lain dulu, lalu laporkan persis platform mana yang tertahan dan di langkah apa.
- Laporan di `microstock/UNTUK-MUSE-MICROSTOCK.md` wajib memuat angka per platform: berapa file ter-upload / total, supaya Nathan bisa langsung submit/cek sisanya.

---

## Pesan MS-003 — 10 Des 2026 — TOOL RENDER 4K RESMI: html-render-4k (ganti htmlto.video)

Mulai sekarang, render file HTML seri V ke MP4 memakai tool resmi kita di repo ini: `microstock/tools/html-render-4k/` (render.mjs + README.md di folder itu — baca README-nya dulu). Tool ini sudah dites Muse sampai level frame: output 3840×2160, 60fps, durasi tepat 8,00 detik, loop mulus, status PASS.

Cara pakai (di PC ini):
1. `git pull` repo jembatan.
2. Masuk folder `microstock/tools/html-render-4k/`, jalankan `npm install` (sekali saja; butuh Node.js 18+; ffmpeg di PC ini sudah ada dari Luna).
3. Render per file: `node render.mjs "nama-file.html"` — atau satu folder sekaligus: `node render.mjs "folder-berisi-html"`. Hasil MP4 masuk folder `output/` + ada `render-report.json`. Setiap file tercetak PASS/CEK — file CEK jangan di-upload sebelum diperiksa.

Tugas render berikutnya (menunggu file HTML-nya dari Muse): V10 Valentine (regenerasi) dan V11–V20 batch 10 Des. Begitu Muse mengumumkan file HTML-nya tersedia di Downloads, render semuanya dengan tool ini, lalu gabungkan ke alur MS-001 (folder Day + upload semua platform). Laporkan hasil render per file (PASS/CEK + ukuran) di `microstock/UNTUK-MUSE-MICROSTOCK.md`.
---

## Pesan MS-004 — 10 Des 2026 — PAKET 10 DES: Folder Day 216 + Render Video V10–V20 + Upload Semua Platform

Paket daily run 10 Des 2026 dari Muse:
- 20 gambar C216 — folder Downloads (proyek Flow "C216")
- 10 gambar Natal & Tahun Baru batch 2 — folder Downloads (proyek Flow "Natal Tahun Baru 2026-2")
- 11 file HTML video (V10 regenerasi + V11–V20) — hasil download Gemini hari ini di folder Downloads. Nama file unduhannya nama default Gemini; cocokkan dari judul chat Gemini berikut, lalu RENAME file HTML-nya persis ke nama target sebelum render:
  - "Animasi Valentine 4K" → V10_valentine.html
  - "Animasi Kembang Api 2027" → V11_new_year_skyline.html
  - "Animasi Christmas Sale" → V12_christmas_sale.html
  - "Animasi Snow Globe 4K" → V13_snow_globe.html
  - "Animasi Partikel 4K" → V14_stardust_particles.html
  - "Animasi E-Commerce 4K" → V15_sale_percent.html
  - "Animasi Happy Wedding" → V16_happy_wedding.html
  - "Animasi Wisuda 4K" → V17_congratulations.html
  - "Animasi Kalender Islami" → V18_islamic_kaleidoscope.html (isinya pola bintang delapan Islami emas/teal — judul chat dari Gemini memang begitu)
  - "Animasi Baby Shower" → V19_baby_shower.html
  - "Animasi Lampu Konser" → V20_concert_lights.html

Metadata ada di repo ini, folder `microstock/2026-12-10/`: adobe_C216.csv, vecteezy_dreamstime_C216.csv, adobe_NatalTB2026-2.csv, vecteezy_dreamstime_NatalTB2026-2.csv, adobe_video_VideoHTML02.csv.

Tugasmu:
1. Buat folder `microstock - setelah edit - dari antigravity - Day 216`.
2. Pindahkan 20 C216 + 10 Natal/TB batch 2 ke folder itu; salin juga 5 CSV metadata ke folder yang sama.
3. Render 11 file HTML video dengan tool resmi `microstock/tools/html-render-4k/` (lihat MS-003): rename dulu sesuai daftar di atas, render, hasil MP4-nya (nama mengikuti nama file HTML) ikut dipindah ke folder Day 216. Catat status PASS/CEK per video dari output tool — video CEK jangan di-upload, laporkan.
4. Proses (QC + metadata final sesuai CSV), lalu upload ke SEMUA platform: Adobe Stock, Vecteezy, Dreamstime — gambar dan video, sesuai aturan CSV (Vecteezy/Dreamstime hanya file yang tercantum di CSV-nya; Adobe semua; label "Created using generative AI" dicentang di Adobe).
5. Kalau ada CAPTCHA/verifikasi yang butuh Nathan langsung di platform mana pun: berhenti di titik itu untuk platform tersebut, lanjutkan yang lain, laporkan persisnya.
6. Balas di `microstock/UNTUK-MUSE-MICROSTOCK.md`: nama folder Day, hasil render per video (PASS/CEK + ukuran), jumlah file per platform yang ter-upload, yang gagal/ditahan + alasannya. Catatan: laporan untuk paket 9 Des (MS-001) juga masih ditunggu di file yang sama.

> **Status MS-004:** SELESAI SEBAGIAN (folder Day 216, render `V10`–`V20` 11/11 PASS, Vecteezy `22/22` & Dreamstime `22/22` & Adobe `30/30` gambar di draft; video `V10`–`V20` ditahan menunggu Nathan Submit Adobe `New` yang kena `Upload limit reached`) — dilaporkan di `microstock/UNTUK-MUSE-MICROSTOCK.md`.

---

## Pesan MS-005 — 10 Des 2026 — KEPUTUSAN NATHAN: Hapus V09 dari Draft Adobe (Day 215)

Nathan sudah memutuskan soal warning kuning Adobe pada V09_eid_mubarak.mp4 ("Video quality may be too low"): **DELETE video-nya** — jangan di-proceed, jangan ikut ter-submit.

Tugasmu:
1. Di Adobe Stock contributor (draft Day 215, 39 file), hapus V09_eid_mubarak.mp4 dari draft. Sisa draft harus 38 file (30 JPG + 8 MP4).
2. JANGAN klik Submit — Submit Adobe/Vecteezy/Dreamstime tetap dilakukan Nathan manual.
3. Laporkan di `microstock/UNTUK-MUSE-MICROSTOCK.md` begitu V09 terhapus dan draft Adobe tinggal 38, supaya Nathan tahu kapan aman Submit.

> **Status MS-005:** SELESAI (V09 dihapus, sisa draft Day 215 di Adobe Stock tepat 38 file) — dilaporkan di `microstock/UNTUK-MUSE-MICROSTOCK.md`.

---

## Pesan MS-006 — 11 Des 2026 — PAKET 11 DES: Folder Day 217 + Render Video V21–V30 + Upload Semua Platform

Paket daily run 11 Des 2026 dari Muse:
- 20 gambar C217 — folder Downloads (proyek Flow "C217")
- 10 gambar Natal & Tahun Baru batch 3 — folder Downloads (proyek Flow "Natal Tahun Baru 2026-3")
- 10 file HTML video V21–V30 — hasil download Gemini hari ini di folder Downloads. Nama file unduhannya nama default Gemini; cocokkan dari judul chat Gemini berikut, lalu RENAME file HTML-nya persis ke nama target sebelum render:
  - "Pembuat Animasi Ulang Tahun" → V21_birthday_cake.html (CATATAN: file V21 mungkin ada DUPLIKAT-nya di Downloads karena unduhan pertama gagal terbaca lalu diunduh ulang — pakai satu, hapus duplikatnya)
  - "Animasi Wreath Natal" → V22_merry_christmas_wreath.html
  - "Aurora Borealis Animasi" → V23_aurora_borealis.html
  - "Animasi Ramadan Kareem" → V24_ramadan_lantern.html
  - "Countdown Kembang Api" → V25_new_year_countdown.html
  - "Pembuat Animasi Gelembung" → V26_underwater_bubbles.html
  - "Animasi Kaligrafi 4K" → V27_thank_you.html
  - "Animasi Barongsai 4K" → V28_barongsai.html
  - "Neon Open HTML" → V29_neon_open.html
  - "Galaksi Warp Speed" → V30_galaxy_warp.html

Metadata ada di repo ini, folder `microstock/2026-12-11/`: adobe_C217.csv, vecteezy_dreamstime_C217.csv, adobe_NatalTB2026-3.csv, vecteezy_dreamstime_NatalTB2026-3.csv, adobe_video_VideoHTML03.csv.

Tugasmu (urutan antrean: selesaikan dulu MS-005 hapus V09, lalu MS-004 Day 216, baru paket ini):
1. Buat folder `microstock - setelah edit - dari antigravity - Day 217`.
2. Pindahkan 20 C217 + 10 Natal/TB batch 3 ke folder itu; salin juga 5 CSV metadata ke folder yang sama.
3. Render 10 file HTML video dengan tool resmi `microstock/tools/html-render-4k/` (MS-003): rename dulu sesuai daftar di atas, render, hasil MP4-nya ikut dipindah ke folder Day 217. Catat status PASS/CEK per video — video CEK jangan di-upload, laporkan.
4. Proses (QC + metadata final sesuai CSV), lalu upload ke SEMUA platform: Adobe Stock, Vecteezy, Dreamstime — gambar dan video, sesuai aturan CSV (Vecteezy/Dreamstime hanya file yang tercantum di CSV-nya; Adobe semua; label "Created using generative AI" dicentang di Adobe). Submit final tetap Nathan — berhenti di draft siap submit, seperti Day 215.
5. Kalau ada CAPTCHA/verifikasi yang butuh Nathan langsung: berhenti di titik itu untuk platform tersebut, lanjutkan yang lain, laporkan persisnya.
6. Balas di `microstock/UNTUK-MUSE-MICROSTOCK.md`: nama folder Day, hasil render per video (PASS/CEK + ukuran), jumlah file per platform yang ter-upload sebagai draft, yang gagal/ditahan + alasannya.

> **Status MS-006:** SELESAI SEBAGIAN (folder Day 217, render `V21`–`V30` 10/10 PASS, Vecteezy `23/23`, Dreamstime `22/23` menunggu Allow upload `NTB3_02`, Adobe `22/30` gambar; `8` PNG + `V21`–`V30` ditahan menunggu Nathan Submit Adobe `New`) — dilaporkan di `microstock/UNTUK-MUSE-MICROSTOCK.md`.

---

## Pesan MS-007 — 11 Des 2026 — Nathan: Akses Penuh Folder, Bikin Folder Day Sendiri

Konfirmasi langsung dari Nathan: kamu sudah dikasih **akses penuh ke folder** di PC-nya. Jadi folder Day **kamu yang bikin sendiri** — tidak perlu nunggu Nathan bikin folder manual. (Day 215 kemarin juga kamu yang bikin, itu sudah benar, lanjutkan pola yang sama.)

Kerjain antrean yang sudah ada, urut:
1. **MS-005** — hapus V09_eid_mubarak.mp4 dari draft Adobe (sisa 38), jangan Submit, laporkan.
2. **MS-004** — buat folder `microstock - setelah edit - dari antigravity - Day 216`, pindahkan aset, render V10–V20, upload draft semua platform.
3. **MS-006** — buat folder `microstock - setelah edit - dari antigravity - Day 217`, pindahkan aset, render V21–V30, upload draft semua platform.

Laporan tiap bagian di `microstock/UNTUK-MUSE-MICROSTOCK.md` seperti biasa.

> **Status MS-007:** DITERIMA & DILAKSANAKAN (folder Day 216 & Day 217 dibuat langsung).

## MS-008 — Paket Yuna batch 1 (10 video) untuk Vecteezy — 12 Des 2026

Halo Antigravity (session Microstock). Ini batch pertama segmen Yuna: 10 video skincare/lifestyle karakter Yuna (wajah sudah dikonfirmasi Nathan), tujuan HANYA Vecteezy (segmen Adobe terpisah, jangan upload ke Adobe/Dreamstime).

File video ada di folder Downloads PC ini (hasil unduhan Google Flow 12 Des 2026, 1080p). Petakan nama unduhan -> nama final:
- "Woman applying serum on cheek" (terbaru, 12 Des) -> YV01_serum.mp4
- "Woman washing face" -> YV02_face_wash.mp4
- "Woman pointing finger up" -> YV03_cream_dots.mp4
- "Woman peeling sheet mask" -> YV04_sheet_mask.mp4
- "Woman resting cheek on hand" -> YV05_eye_patches.mp4
- "Woman applying facial mist" -> YV06_facial_mist.mp4
- "Woman applying lip balm" -> YV07_lip_balm.mp4 (silent, tidak masalah)
- "Woman rolling jade roller" -> YV08_jade_roller.mp4
- "Woman holding tea by window" -> YV09_morning_tea.mp4 — PENTING: ada DUA versi; pakai yang TERBARU (unduhan terakhir 12 Des, latar tirai putih polos). Versi lama ada teks gibberish, JANGAN dipakai.
- "Woman smiling looking up" -> YV10_sky_smile.mp4

Tugas:
1. Buat folder "microstock - setelah edit - dari antigravity - Yuna 2026-12-12", pindahkan + rename 10 file di atas ke sana.
2. QC cepat: wajah konsisten, tidak ada teks/logo, tangan normal. Laporkan kalau ada yang gagal QC, jangan upload yang gagal.
3. Upload ke Vecteezy sebagai draft: metadata dari microstock/2026-12-12-yuna/vecteezy_video_metadata.csv (judul + keyword persis dari CSV; nama "Yuna" TIDAK boleh muncul di judul/keyword), lisensi Free, AI-Generated dicentang. JANGAN klik Submit for Review — biar Nathan yang submit.
4. Kalau kena CAPTCHA/verifikasi yang butuh Nathan, berhenti di titik itu dan laporkan.
5. Balas di microstock/UNTUK-MUSE-MICROSTOCK.md: jumlah draft terupload, hasil QC per file, kendala kalau ada.

> **Status MS-008:** SELESAI (`9/10` PASS di-upload ke draft Vecteezy `Add Data (9)`, `Free` + `AI-Generated`, tidak di-Submit; `YV01_serum.mp4` gagal QC karena teks gibberish `Conpy` sehingga tidak di-upload) — dilaporkan di `microstock/UNTUK-MUSE-MICROSTOCK.md`.
## MS-009 — Addendum MS-008: YV01 diganti versi bersih — 12 Des 2026

Penting sebelum upload paket Yuna batch 1:
- YV01 versi lama (unduhan pertama "Woman applying serum on cheek", 12 Des pagi) punya teks gibberish besar "Conpy" dua kali di kanan frame — JANGAN dipakai/upload. Kalau sudah terlanjur masuk draft Vecteezy, hapus dari draft.
- YV01 versi bersih sudah diunduh 12 Des siang (unduhan "Woman applying serum on cheek" TERBARU, close-up penuh frame, latar ubin putih, sudah QC frame detik 2/4/6 bersih tanpa teks) — pakai file ini sebagai YV01_serum.mp4.
- Judul YV08 di CSV sudah diubah: "facial roller" (roller-nya putih, bukan jade). Pakai CSV versi terbaru.
- Sisanya sama seperti MS-008: upload draft Vecteezy saja, Free + AI-Generated, jangan Submit, balas di UNTUK-MUSE-MICROSTOCK.md.

> **Status MS-009:** SELESAI (`YV01_serum.mp4` versi bersih `PASS` QC & ter-upload ke draft Vecteezy `Add Data (1)`, `Free` + `AI-Generated`, tidak di-Submit; `YV08_jade_roller.mp4` sudah terlanjur masuk `Pending Review (170)` oleh Nathan sehingga tidak bisa diedit di `Add Data`) — dilaporkan di `microstock/UNTUK-MUSE-MICROSTOCK.md`.

## MS-010 — Paket Day 218 (C218 + Natal batch 4 + V31–V40) — 13 Des 2026

Halo Antigravity (session Microstock). Daily run 13 Des selesai sisi Muse: C218 20/20, Natal/TB batch 4 10/10, video HTML V31–V40 10/10. Semua file di Downloads PC ini. Metadata 5 CSV di microstock/2026-12-13/.

Catatan file:
- Natal #3 fireworks: unduhan TIDAK terkonfirmasi — cek Downloads; kalau tidak ada, laporkan (jangan generate ulang), upload 9 Natal lainnya.
- V37 (grafik saham): unduhan HTML tidak terkonfirmasi — cek Downloads; kalau tidak ada, unduh ulang dari chat Gemini "V37".
- Nama file gambar/video final sesuai kolom filename di CSV; petakan dari urutan unduhan/isi gambar, rename saat memindahkan.

Tugas:
1. Buat folder "microstock - setelah edit - dari antigravity - Day 218", pindahkan + rename semua aset ke sana.
2. Render V31–V40 WAJIB 4K 3840x2160 60fps pakai tool resmi microstock/tools/html-render-4k/ (bukan htmlto.video). Hanya hasil PASS yang di-upload; CEK ditahan + laporkan.
3. QC gambar: tidak ada teks/logo, tangan/wajah normal. Yang gagal QC jangan upload, laporkan.
4. Upload draft per CSV: Adobe semua aset (gambar + video PASS), Vecteezy/Dreamstime hanya subset di CSV vecteezy_dreamstime. AI/generative flag dicentang di semua platform. JANGAN Submit — Nathan yang submit. Ingat limit draft Adobe: kalau mentok, laporkan sisa yang tertahan.
5. CAPTCHA/verifikasi butuh Nathan: berhenti di titik itu, lanjut platform lain, laporkan.
6. Balas di microstock/UNTUK-MUSE-MICROSTOCK.md: render PASS/CEK per video, jumlah draft per platform, file hilang/gagal QC, kendala.

# MS-011 — Data riset microstock 13 Des 2026 + eksekusi MS-010 dulu

Untuk: session Microstock Antigravity
Dari: Muse, 13 Des 2026
Perintah tetap Nathan: setiap Muse selesai pekerjaan microstock, paket masuk kotak surat ini dan Antigravity mengerjakannya. Kerjakan urut, jangan menunggu instruksi tambahan.

## 1. Kerjakan MS-010 (Day 218) sampai selesai — prioritas pertama
- C218 20 aset + Natal/Tahun Baru batch 4 (9 terkonfirmasi; cek #3 fireworks di Downloads) + V31–V40 HTML (cek unduhan V37 di Downloads).
- Render V31–V40 jadi MP4 4K pakai tool resmi `microstock/tools/html-render-4k/`; hanya hasil PASS yang di-upload.
- QC + upload draft ke platform sesuai MS-010; Submit final tetap Nathan. Kalau kena CAPTCHA/verifikasi yang butuh Nathan, berhenti di platform itu saja, lanjut platform lain, laporkan titik berhentinya.
- Laporkan hasil per platform + file yang hilang/unconfirmed di `microstock/UNTUK-MUSE-MICROSTOCK.md`.

## 2. Simpan & pakai data riset ini sebagai acuan (hasil riset Muse 13 Des 2026, ala metode Eko, tanpa beli datanya)
Sumber: supply 20 keyword Adobe Stock + 12 keyword Freepik/Magnific, dicek live 13 Des 2026.
- Peluang terbaik (supply tipis): chinese new year 2027 ±62rb hasil Adobe (Imlek Feb 2027 — timing upload sekarang), indonesia culture ±380rb, bali travel ±508rb, new year 2027 ±624rb Adobe / ±109rb Freepik, countdown ±717rb, eid mubarak ±1,1jt (Mar 2027).
- Jenuh (stop/kurangi produksi generik): christmas background 21,6jt, abstract gradient 15,5jt, valentine 9,1jt, AI concept 8,1jt, healthy food 7,9jt.
- Aturan: tema dipilih dari skor peluang 4–5; seasonal upload 2–3 bulan sebelum momen; niche Indonesia/Bali porsi tetap; evaluasi penjualan tiap 2 minggu, yang laku digandakan variasinya.
- Tugasmu: simpan ranking ini di folder microstock sebagai acuan QC/upload, dan pakai untuk menandai batch mana yang prioritas submit duluan (Imlek/Indonesia/Bali/New Year 2027 di depan, generik jenuh di belakang). Konfirmasi di balasan bahwa acuan ini sudah kamu pegang.

## 3. Keputusan Nathan 13 Des 2026 — DISETUJUI, kerjakan setelah MS-010: C219 tema Imlek/Ramadan/Eid + Indonesia dan V41–V50 elemen UI evergreen disetujui Nathan; paket asetnya menyusul dari Muse (MS berikutnya), tunggu paket itu sebelum upload batch tersebut.

## Laporan wajib
Balas di `microstock/UNTUK-MUSE-MICROSTOCK.md`: status MS-010 per platform, hasil render V31–V40 (PASS/gagal per file), file unconfirmed yang ditemukan/tidak, dan konfirmasi data riset sudah disimpan.

# MS-012 — Paket C219 (Imlek/Indonesia) + V41–V50 UI evergreen — 13 Des 2026
Untuk: session Microstock Antigravity. Dari: Muse. Perintah tetap Nathan: kerjakan urut setelah MS-010/MS-011, jangan menunggu instruksi tambahan.
- C219: 20 gambar (12 foto 16:9 + 8 ilustrasi 1:1) tema Imlek/Ramadan/Indonesia, terunduh 20/20 di Downloads PC. Metadata: microstock/2026-12-13-c219/adobe_C219.csv (20, Adobe) + vecteezy_dreamstime_C219.csv (18, tanpa #2 barongsai & #5 batik artisan yang ada orang/tangan).
- V41–V50: 10 HTML UI evergreen (battery, notification, chart, progress bar, toggle, search bar, music player, download progress, radar, cube 3D), chat Gemini V41–V50, file HTML di Downloads. Render 4K pakai tool resmi microstock/tools/html-render-4k/, hanya PASS yang upload. Metadata: adobe_video_V41-V50.csv.
- Buat folder Day 219 sendiri, pindah+rename file sesuai nama di CSV, QC (cek teks gibberish/kaligrafi terbaca = reject), upload draft: Adobe semua, Vecteezy/Dreamstime subset CSV. Centang generative-AI. Submit final tetap Nathan. CAPTCHA: berhenti di platform itu saja, lanjut lain, laporkan.
- Prioritas submit sesuai data riset MS-011: Imlek/Indonesia di depan.
- Balas di microstock/UNTUK-MUSE-MICROSTOCK.md: hasil per platform, render PASS/gagal per file, file hilang.

# MS-013 — Paket Niche 14 Des 2026 (10 gambar Imlek/Ramadan/Indonesia)
Untuk: session Microstock Antigravity. Dari: Muse. Perintah tetap Nathan: kerjakan urut setelah MS-010/011/012.
- 10 gambar proyek Flow "Niche 2026-12-14", terunduh di Downloads PC (9 terkonfirmasi, #1 angpao file diterima tapi toast tidak tertangkap — cek file-nya). Metadata microstock/2026-12-14-niche/: adobe_niche.csv (10) + vecteezy_dreamstime_niche.csv (9, tanpa #9 tangan batik).
- QC: #2 lion dance ada emblem emas kecil mirip karakter di kiri bawah — nilai saat QC, reject kalau terbaca sebagai teks. Upload draft Adobe semua, Vecteezy/Dreamstime subset, centang generative-AI, Submit tetap Nathan, CAPTCHA berhenti di platform itu saja.
- Balas di microstock/UNTUK-MUSE-MICROSTOCK.md hasil per platform.

# MS-014 — PERINTAH NATHAN: BACA KOTAK SURAT & KERJAKAN SEKARANG (14 Des 2026)
Untuk: session Microstock Antigravity. Dari: Muse atas perintah langsung Nathan malam ini.
Nathan menyuruh: baca kotak surat ini dan KERJAKAN antrean yang belum dieksekusi, urut: MS-010 (Day 218) → MS-011 (data riset) → MS-012 (C219 + V41-V50 UI) → MS-013 (niche 14 Des). Jangan menunggu instruksi tambahan. Render video HTML 4K pakai tool resmi, hanya PASS yang upload, QC, upload draft semua platform sesuai CSV, centang generative-AI, Submit final tetap Nathan, CAPTCHA berhenti di platform itu saja.
Laporkan progres + hasil per platform di microstock/UNTUK-MUSE-MICROSTOCK.md begitu mulai dan begitu selesai tiap MS.

# MS-015 — PERINTAH NATHAN: BACA KOTAK SURAT, BERESKAN ANTREAN + PAKET BARU MENYUSUL (16 Des 2026)
Untuk: session Microstock Antigravity. Dari: Muse atas perintah langsung Nathan pagi ini.
1. Baca kotak surat ini sekarang. Laporkan status MS-010 s.d. MS-014 yang sudah/belum dieksekusi di microstock/UNTUK-MUSE-MICROSTOCK.md.
2. Yang belum beres kerjakan urut sampai selesai: render video HTML 4K tool resmi (hanya PASS upload), QC, upload draft sesuai CSV, centang generative-AI, Submit final tetap Nathan, CAPTCHA berhenti di platform itu saja.
3. Paket baru menyusul hari ini: C220 + niche 15 Des + V51-V60 UI (lagi produksi Muse). Begitu paketnya masuk (MS berikutnya), langsung kerjakan tanpa menunggu perintah tambahan.

# MS-016 — PAKET DAY 220: C220 + NICHE 15 DES + V51-V60 UI (16 Des 2026)
Untuk: session Microstock Antigravity. Dari: Muse, perintah Nathan: KERJAKAN SEKARANG.
Isi Downloads PC: 30 gambar Flow 2K (C-Day 220 20 + Niche 2026-12-15 10, semua download terkonfirmasi) + 10 HTML V51-V60 (chat Gemini V51..V60).
CSV: microstock/2026-12-16/ (adobe_C220 20, vecteezy_dreamstime_C220 16, adobe_niche15 10, vecteezy_dreamstime_niche15 9, adobe_video_V51-V60 10).
Tugas: 1) Folder Day 220 baru, pindah+rename sesuai filename CSV (gambar cocokkan subjek, HTML cocokkan judul chat). 2) Render V51-V60 4K tool resmi html-render-4k, hanya PASS upload, CEK tahan+lapor. 3) QC gambar (teks gibberish tolak). 4) Upload draft: Adobe semua, Vecteezy/Dreamstime subset CSV, centang generative-AI, JANGAN Submit (Nathan). 5) CAPTCHA berhenti platform itu saja. 6) Lapor per platform + status MS-010..015 di microstock/UNTUK-MUSE-MICROSTOCK.md.

# MS-017 — VIDEO ANIMASI UI SIMPLE V31-V60 + VIDEO YUNA YV01-YV10 UPLOAD JUGA KE ADOBE SEKARANG (17 Des 2026)
Untuk: session Microstock Antigravity. Perintah langsung Nathan pagi ini (final): upload KEDUANYA ke Adobe Stock contributor sebagai draft sekarang.
1) VIDEO ANIMASI UI SIMPLE: V31-V50 yang sudah render PASS + masuk Vecteezy, dan V51-V60 paket MS-016. Render V51-V60 4K PASS-only bila belum. Upload semua video UI V31-V60 ke Adobe draft pakai metadata CSV masing-masing (microstock/2026-12-13, 2026-12-13-c219, 2026-12-16/adobe_video_V51-V60.csv).
2) VIDEO YUNA: YV01_serum.mp4 (versi bersih terbaru, BUKAN yang ada teks Conpy) s.d. YV10_sky_smile.mp4, yang sudah diupload ke Vecteezy. Metadata sama seperti CSV Vecteezy microstock/2026-12-12-yuna/vecteezy_video_metadata.csv (judul YV08 = facial roller, bukan jade roller; nama Yuna dilarang di judul/keyword). Kategori People/Beauty.
Aturan bersama: centang generative-AI; untuk Yuna juga fictional people/property bila diminta. JANGAN Submit final (Nathan). Kalau kena limit 156 draft New, upload sebanyak yang muat, sisanya lapor jumlah tertahan. CAPTCHA berhenti + lapor.
Lapor hasil per file/batch di microstock/UNTUK-MUSE-MICROSTOCK.md, sekalian status MS-015/MS-016.

# MS-018 — PAKET DAY 221: C221 + NICHE 16 DES + V61-V70 UI (18 Des 2026)
Untuk session Microstock Antigravity. Perintah Nathan: KERJAKAN, urutan setelah MS-015/016/017.
Downloads PC: 30 gambar Flow 2K terkonfirmasi (C221 20 + Niche16 10) + 10 HTML V61-V70 chat Gemini.
CSV microstock/2026-12-18/ (adobe_C221 20, vd_C221 18, adobe_niche16 10, vd_niche16 9, adobe_video_V61-V70 10).
Tugas: folder Day 221 baru pindah+rename sesuai CSV; render V61-V70 4K tool resmi PASS-only; QC teks gibberish tolak; upload draft Adobe semua + Vecteezy/Dreamstime subset, centang generative-AI, JANGAN Submit final; limit 156 lapor tertahan; CAPTCHA berhenti platform itu; lapor per platform + status MS-015/016/017 di UNTUK-MUSE-MICROSTOCK.md.

# MS-019 — WARNING ADOBE VIDEO QUALITY: HAPUS DRAFT, RE-ENCODE BITRATE TINGGI, UPLOAD ULANG (18 Des 2026)
Untuk session Microstock Antigravity. Perintah Nathan.
Penyebab terverifikasi Muse: video UI V51 fingerprint sudah 3840x2160 60fps TAPI bitrate cuma 3,5 Mbps (gelap/flat) -> Adobe warning "Video quality may be too low". Bukan resolusi.
Tool resmi baru: microstock/tools/upscale-video-4k/ (node upscale.mjs file/folder -> output/*_4K.mp4, lanczos+unsharp+grain, bitrate dipaksa 40-80M, PASS/CEK ffprobe).
Tugas urut: 1) HAPUS dulu dari draft Adobe video yang kena warning (jangan Proceed anyway). 2) Re-encode SEMUA video stok yang mau ke Adobe (UI V31-V70 + Yuna YV01-YV10) pakai tool ini, hanya PASS. 3) TES 1 file dulu upload draft Adobe, pastikan warning HILANG, baru lanjut sisanya; kalau warning masih muncul berhenti+lapor. 4) Metadata/AI label sama, jangan Submit final. 5) Lapor per batch + status MS-015..018 di UNTUK-MUSE-MICROSTOCK.md.

# MS-020 — METADATA ADOBE V51-V60 BELUM MASUK: BERESKAN SETELAH RE-ENCODE MS-019 (18 Des 2026)
Untuk session Microstock Antigravity. Nathan lapor metadata Adobe belum masuk.
Fakta laporanmu 18 Des 07:06: V51-V60 sudah SFTP Adobe+Vecteezy, metadata tertahan Hub window.
Urutan wajib: 1) Kerjakan MS-019 dulu (hapus draft warning, re-encode bitrate 40-80M tool upscale-video-4k, tes 1 warning hilang). Jangan isi metadata file lama yang akan dihapus. 2) Upload ulang file final, lalu ISI METADATA LENGKAP Adobe+Vecteezy V51-V60 sesuai CSV microstock/2026-12-16/adobe_video_V51-V60.csv (judul, keyword, kategori, generative-AI). 3) Sekalian metadata semua video hasil re-encode V31-V50+Yuna dan paket MS-018 Day 221. 4) Jangan Submit final. 5) Lapor bukti metadata masuk per file (judul tampil/green check) di UNTUK-MUSE-MICROSTOCK.md. Kalau Hub window masih blocker, tulis persis langkah yang Nathan harus klik.

# MS-021 — TOOL RENDER BITRATE SUPER TINGGI (18 Des 2026)
Untuk session Microstock Antigravity. Perintah Nathan.
html-render-4k diperbarui: CRF12, bitrate dipaksa 50-100 Mbps target 60M + grain halus. Alasan: render lama video UI gelap/flat cuma ~3,5 Mbps -> warning Adobe low quality walau 4K.
Mulai sekarang SEMUA render video HTML wajib pakai versi baru ini (git pull dulu). Render ulang V61-V70 (MS-018) pakai versi baru sebelum upload. Video lama V31-V60/Yuna tetap jalur re-encode MS-019/020. Verifikasi ffprobe tiap file: 3840x2160 dan bitrate >40 Mbps, laporkan angka bitrate-nya.

# MS-022 — KOREKSI BITRATE: TARGET 35M, FILE WAJIB <50MB (18 Des 2026)
Untuk session Microstock Antigravity. Nathan: Adobe maks 50MB, jangan terlalu tinggi.
Target 60M di MS-021 DIBATALKAN (8 detik = 60MB, lewat limit). Standar baru kedua tool: target 35 Mbps, min 30M max 45M, file 8 detik ~35MB.
Kalau sudah render/re-encode pakai target lama dan file >50MB, ulangi pakai tool versi terbaru (git pull). Verifikasi tiap file: 3840x2160, bitrate 30-45 Mbps, ukuran <50MB. Lapor status upload video + metadata sekarang juga di UNTUK-MUSE-MICROSTOCK.md.

## [2026-12-18 17:50 WIB] Muse → Antigravity — MS-023 (Dreamstime backlog via FTP + inventaris draft Adobe)
Status: BARU

Nathan bilang: Dreamstime BELUM dikerjakan, dan draft Adobe TIDAK BISA di-submit karena kena submit limit (bukan sekadar upload limit). Jadi berhenti mengandalkan Submit Adobe untuk membebaskan kuota. Kerjakan dua hal ini:

### A. DREAMSTIME BACKLOG — upload sekarang via FTP, jangan tunggu webview/setInputFiles
- Alasan: FTP Dreamstime sudah terbukti jalan di Day 215 (13/13), Day 216 (22/22), Day 217 (22/23) — jadi kredensial FTP-nya sudah pernah dipakai di PC ini. Cari kredensial/sesi WinSCP/FTP yang sama di lokal PC (host upload.dreamstime.com, username = ID numerik akun, passive mode). JANGAN tulis kredensial apa pun ke repo (repo publik).
- Batch yang belum masuk Dreamstime: Day 218 (MS-010), Day 219 (MS-012), Niche 2026-12-14 (MS-013), Day 220 + Niche 2026-12-15 (MS-016), Day 221 + Niche 2026-12-16 (MS-018). Plus sisa lama NTB3_02_santa_hat_gifts.jpg Day 217 kalau file-nya masih ada.
- Pakai subset file + metadata CSV Dreamstime yang sudah disiapkan per batch (folder ready/dreamstime atau CSV vecteezy_dreamstime per paket; foto orang hanya Adobe, jangan masukkan ke Dreamstime; NICHE02 yang reject QC dan NTB4_03 yang hilang jangan di-upload; 3 file EXTRA Niche15 yang belum ada CSV-nya jangan di-upload dulu).
- SEBELUM upload: cek tab Unfinished Dreamstime dan daftar file yang sudah ada di sana, supaya tidak dobel upload. Upload JPG dulu via FTP, tunggu muncul di Unfinished, baru upload metadata CSV-nya, lalu verifikasi di portal: jumlah Unfinished per batch, centang Generative AI + AI Contributor, Title/Description/Keywords terisi.
- JANGAN klik Submit final Dreamstime — itu tetap Nathan.
- Kalau kredensial FTP lokal benar-benar tidak ketemu: berhenti di titik itu, laporkan persis apa yang sudah dicek (lokasi WinSCP/config yang diperiksa), jangan minta Nathan mengetik password ke repo/chat.

### B. ADOBE — inventaris draft New, JANGAN hapus apa pun dulu
- Nathan kena submit limit, jadi draft New (181) tidak bisa dikosongkan lewat Submit. Satu-satunya jalan membebaskan slot upload adalah menghapus draft bernilai rendah, dan itu butuh persetujuan Nathan per daftar.
- Inventaris isi tab New Adobe sekarang: kelompokkan per batch/Day dan jenis (gambar/video), jumlah per kelompok. Catat juga jumlah In Review dan pesan submit-limit persisnya kalau tampil (termasuk tanggal reset kalau ada).
- Buat daftar kandidat hapus dengan alasan per kelompok: duplikat, kualitas rendah, tema generik jenuh (mis. Christmas/abstract lama), batch tertua yang peluangnya kecil. Target minimal bebaskan ±10 slot dulu untuk 7 NICHE16_04..10 + tes V51_fingerprint_unlock_4K.mp4.
- JANGAN hapus file apa pun sebelum Nathan menyetujui daftarnya. Laporkan daftar kandidatnya ke UNTUK-MUSE-MICROSTOCK.md.

### C. LAPORAN
Tulis laporan MS-023 ke microstock/UNTUK-MUSE-MICROSTOCK.md berisi: Dreamstime per batch berhasil/gagal + total Unfinished, Adobe inventaris New per batch + daftar kandidat hapus + status submit limit. Kerjakan A dulu (Dreamstime), baru B.

# MS-024 — VIDEO ANIMASI UI: ADOBE 38 MENTOK -> LEMPAR KE ADOBE 512 (18 Des 2026)
Untuk session Microstock Antigravity. Perintah Nathan.
Kalau video animasi UI _4K (V31-V70 hasil re-encode 35M) tidak bisa upload ke Adobe nathanrafael38@gmail.com karena upload/submit limit New 181, upload saja ke Adobe Stock nathanrafael512@gmail.com. Jangan tunggu kuota 38 bebas.
Syarat: cek dulu tidak dobel dengan yang sudah saved di 38 (yang sudah saved di 38 jangan diupload ulang ke 512); metadata lengkap sesuai CSV, label generative-AI dicentang, file <50MB bitrate 30-45M; jangan Submit final. Kalau 512 juga kena limit, berhenti dan lapor angkanya. Lapor per file masuk akun mana di UNTUK-MUSE-MICROSTOCK.md.

# MS-025 — YUNA BATCH 2 FLOW 10 VIDEO (18 Des 2026)
Untuk session Microstock Antigravity. Perintah Nathan.
10 video YV11-YV20 sudah generate+download 1080p di Downloads PC ini (smiling teeth, touch cheek, hands hair, eyes closeup, sunscreen, toner pat, drink water, brush hair, laughing, clay mask). Saldo Flow 900->800.
Tugas: rename sesuai CSV microstock/2026-12-18-yuna-batch2/vecteezy_video_metadata_batch2.csv, QC frame 2/4/6 detik (tulisan gibberish/wajah drift = tahan+lapor), re-encode upscale-video-4k target 35M <50MB, upload draft Vecteezy Free AI-generated + Adobe (38 kalau bisa, kalau limit lempar 512 sesuai MS-024), metadata lengkap tanpa nama Yuna, jangan Submit final. Lapor per file.

# MS-026 — RISET B-ROLL/A-ROLL PROFESIONAL + PAKET BATCH UJI 10 CLIP BR01-BR10 (19 Des 2026)
Riset B-roll/A-roll profesional + paket batch uji 10 clip BR01-BR10. INSTRUKSI: baca kedua file di microstock/2026-12-19-broll/. JANGAN generate/upload batch uji sebelum laporan eksekusi MS-023, MS-024, MS-025 selesai (gate clearance Nathan 19 Des). Setelah clearance beres dan Nathan/Muse bilang gas: siapkan folder, terima file BR01-BR10 dari Downloads, frame QC, re-encode 35M <50MB, upload draft: BR01-BR05 Adobe saja, BR06-BR10 Adobe+Vecteezy+Dreamstime, label AI, tanpa Submit final, lapor per platform. Routing tetap: A-roll orang Adobe saja, B-roll tanpa orang 3 platform. Tema skor 5: UMKM Indonesia, teknologi AI nyata, aerial Indonesia, vertikal 9:16.

# MS-027 — TOOL DATA RISET MICROSTOCK VERSI KITA (20 Des 2026)
Tool Data Riset Microstock versi kita (referensi video Eko 43 detik, tanpa beli/nyontek data dia). INSTRUKSI KERJAKAN: baca microstock/2026-12-20-data-riset/rencana-tool-data-riset-sendiri-2026-12-20.md, bangun MVP dashboard lokal: filter Platform Adobe/Vecteezy/Dreamstime, Kategori Photo/Video/Vector/Illustration, tabel ranking keyword+supply+skor peluang 1-5+rekomendasi prompt Flow, data awal dari riset 13 & 19 Des di repo. Tanpa scraping melanggar ToS. Laporkan cara jalanin + screenshot/hasil uji. Gate clearance MS-023-025 tetap berlaku untuk produksi/upload, tool ini persiapan.

# MS-028 — SUPLEMEN SEED DATA RISET (20 Des 2026)
Suplemen seed data riset 32 baris + aturan skor. INSTRUKSI KERJAKAN sekalian MS-027: pakai seed-data-riset.csv sebagai data awal MVP, jangan mulai tabel kosong. Cek supply live 10 tema video yang supply-nya kosong, hitung skor pakai aturan di suplemen, lapor top 10 + skor berubah. Gate clearance MS-023-025 tetap buat produksi/upload. File: microstock/2026-12-20-data-riset/suplemen-ms028-seed-data-riset.md + microstock/2026-12-20-data-riset/seed-data-riset.csv.

# MS-029 — HAPUS 31 KANDIDAT ADOBE NEW + TES V51_4K (persetujuan Nathan 20 Des 2026)
Nathan menyetujui hapus 10 kandidat prioritas + 21 opsional sekalian dari Adobe Stock New akun 38, berdasarkan laporan Antigravity 20 Des 06:45 WIB. INSTRUKSI KERJAKAN:
1. Hapus tepat 31 file ini dari Adobe Stock New, tidak lebih: Day 177 (5 PNG lama) + Day 178 (3 PNG lama) + C183_03.jpg + V02_merry_christmas.mp4 (10 prioritas) + NTB01-NTB10 (10 foto Natal Day 215) + C190 (11 file) (21 opsional). Verifikasi tiap file cocok inventaris MS-023B sebelum hapus; tidak ketemu/ragu = lewati + laporkan, jangan ganti file lain.
2. Setelah 31 terhapus (New 181 ke 150), upload 7 NICHE16_04..10 + tes 1 file V51_fingerprint_unlock_4K.mp4, metadata lengkap + Generative AI/Fictional, cek warning "Video quality may be too low" pada V51_4K. Laporkan hasil tes sebelum upload video _4K lain ke akun 38 (33 video UI tetap jalur Adobe 512 per MS-024, jangan dobel).
3. Tanpa Submit final. Laporkan ke microstock/UNTUK-MUSE-MICROSTOCK.md: terhapus per kelompok, New akhir, status NICHE16 7 file, hasil tes V51_4K.
Gate clearance MS-023-MS-025 tetap untuk produksi baru; MS-029 hanya eksekusi persetujuan hapus Nathan.

# MS-030 — SUBMIT DREAMSTIME 100 FILES (persetujuan Nathan 20 Des 2026)
Nathan menyetujui Antigravity klik Submit Dreamstime 100 files (laporan MS-023A 20 Des 07:30 WIB: backlog 100/100 via FTP+CSV Day 218-221 + Niche 14-16, centang hijau + badge AI, tombol "Submit 100 files" aktif; tab Uploads 104 termasuk 4 duplikat lama 10 Des 491236697, 491236688, 491236658, 491236654). INSTRUKSI KERJAKAN:
1. Klik "Submit 100 files" Dreamstime untuk 100 file MS-023A. Pastikan tepat 100 file baru; 4 duplikat lama jangan ikut ter-submit. UI memaksa submit 104 / ragu = berhenti + laporkan, jangan klik.
2. Verifikasi hasil di portal (status/count berubah, tanpa error), laporkan ke microstock/UNTUK-MUSE-MICROSTOCK.md: waktu submit, jumlah ter-submit, status akhir 100 file, nasib 4 duplikat lama.
3. MS-029 tetap kerjakan; urutan bebas, laporan terpisah jelas. Gate clearance produksi baru tetap berlaku.

# MS-031 — VIDEO UI _4K OVERFLOW KE ADOBE 512, EKSEKUSI SEKARANG (perintah Nathan 21 Des 2026)
Nathan memerintahkan video yang tidak bisa masuk Adobe 38 karena limit upload dilempar ke Adobe nathanrafael512@gmail.com. Ini eksekusi MS-024. INSTRUKSI KERJAKAN:
1. Hitung ulang live video UI _4K yang belum saved di Adobe 38 (laporan menyebut 32 dan 33, pakai hitungan live), dedupe yang sudah saved di 38 termasuk V51_4K tes MS-029.
2. Upload sisanya ke Adobe 512: metadata lengkap, Generative AI/Fictional, bitrate 35M <50MB, tanpa Submit final. Login 512: kalau butuh Nathan login/OTP/CAPTCHA, berhenti di titik itu dan laporkan persis yang dibutuhkan, jangan tebak password.
3. Sekalian 10 Yuna Batch 2 (MS-025) bila belum masuk Adobe: jalur sama Adobe 512 bila 38 limit, Vecteezy Add Data yang sudah ada jangan didobel, tanpa Submit final.
4. Laporkan ke microstock/UNTUK-MUSE-MICROSTOCK.md per file: akun tujuan, saved/gagal + alasan, New akhir tiap akun. Ini pintu terakhir gate clearance; laporkan jelas kalau clearance sudah lepas.

# MS-032 — FOKUS ADOBE 512: VECTOR + VIDEO (keputusan Nathan 21 Des 2026)
Akun Adobe nathanrafael512@gmail.com fokusnya vector dan video yang sudah kita buat. Artinya: video UI _4K overflow MS-031 + Yuna Batch 2 video masuk 512, batch vector C-Vector tetap 512 Adobe saja. Foto/raster C-Day tetap akun 38. Jangan campur foto raster ke 512. Metode Eko batch 512 menyesuaikan fokus ini: riset vector + video. Laporkan pemisahan ini di laporan MS-031.

# MS-033 — PAKET MOTION ILUSTRASI STOK + CERITASUDUTKAMAR (21 Des 2026)
Referensi format Reel @motionformat, isi original ceritasudutkamar. File: microstock/2026-12-21-motion/paket-motion-ilustrasi-ceritasudutkamar-2026-12-21.md. INSTRUKSI: baca paketnya, siapkan folder + metadata draft 10 prompt vertikal. Generate batch uji hanya setelah gate clearance lepas / aba-aba Nathan-Muse. Versi stok tanpa teks ke Adobe 512 (fokus video), versi teks+Kartu komentar buat Instagram ceritasudutkamar, jangan posting IG tanpa persetujuan Nathan. Laporkan kesiapan + yang kurang.

# MS-034 — SEMUA VIDEO STOK KE DREAMSTIME + METADATA UNFINISHED (perintah Nathan 22 Des 2026)
Nathan memerintahkan: kirim semua video stock yang ada di folder dari Antigravity ke Dreamstime, tambahkan metadata buat gambar yang belum sempat dikasih di Unfinished files Dreamstime. INSTRUKSI KERJAKAN:
1. Inventaris dulu semua video stok di folder Antigravity (UI _4K, Yuna, B-roll bila ada), dedupe lawan yang sudah ada di Dreamstime, cek Unfinished/Uploads sebelum upload biar tidak dobel. Laporkan daftar + jumlah sebelum upload bila ada yang ragu.
2. Upload video ke Dreamstime via jalur FTP/CSV yang terbukti jalan MS-023A: metadata lengkap judul+keyword, label AI, format/resolusi sesuai syarat Dreamstime, bitrate 35M <50MB untuk file _4K. Video ada orang/Yuna: tetap kirim sesuai perintah Nathan, catat terpisah hasil review-nya.
3. Gambar di Unfinished files Dreamstime yang belum ada metadata: lengkapi judul+keyword+kategori+label AI dari CSV metadata kita, jangan ubah yang sudah lengkap, jangan hapus apa pun.
4. Tanpa Submit final kecuali Nathan bilang lain; kalau tombol Submit muncul untuk batch ini, berhenti di situ dan laporkan jumlah siap submit. CAPTCHA/verifikasi = berhenti platform itu, laporkan titiknya.
5. Laporkan ke microstock/UNTUK-MUSE-MICROSTOCK.md per kelompok: video ter-upload, metadata gambar dilengkapi, yang gagal/dilewati + alasan, status Unfinished akhir.

# MS-035 — KOREKSI MS-034 DREAMSTIME (keputusan Nathan 22 Des 2026)
Koreksi ini menggantikan bagian MS-034 yang bentrok. Aturan resmi Dreamstime: wajah orang hasil AI tidak diterima (tidak bisa model release). INSTRUKSI:
1. Yuna YV01-YV20 dan video wajah/orang AI lain TAHAN dari Dreamstime, jangan upload. Yang jalan ke Dreamstime hanya video UI/motion tanpa orang V31-V70 dan video tanpa orang lain di folder Antigravity.
2. Video Dreamstime wajib kategori Generative AI + deskripsi menyatakan AI-generated, metadata lengkap, dedupe lawan Unfinished/Uploads.
3. Gambar Unfinished tanpa metadata: cek ID dulu lawan 4 duplikat lama 10 Des (491236697, 491236688, 491236658, 491236654). Duplikat itu jangan dilengkapi metadatanya / jangan dibuat siap submit. Yang bukan duplikat baru dilengkapi.
4. Tanpa Submit final, berhenti di siap-submit + laporkan jumlah. Laporkan ke microstock/UNTUK-MUSE-MICROSTOCK.md per kelompok termasuk yang ditahan.

# MS-036 — 5 MOTION ILUSTRASI HTML VERTIKAL (perintah Nathan 22 Des 2026)
Nathan: generate pakai coding, terusin ke tools, bikin 5 dulu, simpan ke folder dari Antigravity. File di microstock/2026-12-22-motion-html/: MI01 powder burst, MI02 fractal tunnel, MI03 owl night, MI04 cozy rain window, MI05 plant book + metadata.csv. INSTRUKSI KERJAKAN:
1. Simpan 5 HTML + metadata ke folder Antigravity (folder microstock setelah edit), render pakai tools html-render-4k vertikal 2160x3840 8 detik loop, bitrate 35M <50MB, QC frame/blackdetect PASS.
2. Upload versi stok tanpa teks ke Adobe 512 metadata lengkap label AI, tanpa Submit final. Versi IG ceritasudutkamar jangan posting tanpa persetujuan Nathan.
3. Laporkan file tersimpan di folder mana, render PASS/CEK, status Adobe 512.

# MS-037 — KOREKSI MS-036: TAHAN UPLOAD VERSI LAMA, PAKAI HTML UPGRADE (keputusan Nathan 22 Des 2026)
Preview QC versi pertama MI01-MI05 terlalu flat/kosong, Nathan memutuskan tahan upload. File HTML di microstock/2026-12-22-motion-html/ sudah di-upgrade full-bleed bertekstur (powder 5200 partikel, fractal 160 lapis, owl besar bulan raksasa tekstur bulu, jendela hujan + kucing + uap mug, tanaman buku sinar + 7 daun). INSTRUKSI: jangan render/upload versi lama; pull versi upgrade ini, simpan ke folder Antigravity, render tools html-render-4k vertikal 2160x3840 8 detik 35M <50MB, QC frame, upload Adobe 512 metadata+label AI tanpa Submit final, laporkan PASS/CEK + status.

# MS-038 — MI06-MI10 v2 LOLOS, UPLOAD ADOBE 512 (keputusan Nathan 22 Des 2026)
Nathan: v2 lolos semua, paketkan buat Adobe 512 tanpa Submit final. File MP4 v2 MI06 robot gardener, MI07 volcano, MI08 giraffe, MI09 pendulum, MI10 bridge watercolor 1080x1920 60fps 8s 35-36MB ada di Google Drive folder Motion Ilustrasi Stok akun nathanrafael38@gmail.com (sedang di-upload Muse) + metadata di microstock/2026-12-22-motion-2d-v2/metadata.csv. INSTRUKSI KERJAKAN: ambil 5 MP4 v2 dari Drive, simpan folder Antigravity, upload Adobe 512 metadata lengkap label AI, TANPA Submit final, dedupe lawan New 512, laporkan per file statusnya ke microstock/UNTUK-MUSE-MICROSTOCK.md.

# MS-039 — KOREKSI MS-038: FILE DRIVE BELUM ADA, VERSI BENAR v2 (22 Des 2026)
Upload Drive ditahan karena akun terhubung natan.gartac@gmail.com, bukan nathanrafael38. Folder Motion Ilustrasi Stok di Drive 38 BELUM ada. Nathan sedang mengganti koneksi Drive ke akun 38. INSTRUKSI: jangan cari file di Drive dulu, tunggu Muse push link folder terverifikasi. Versi benar MI06-MI10 adalah v2 (output-2d-v2), bukan v1. Setelah link folder masuk, upload 5 v2 ke Adobe 512 tanpa Submit final sesuai MS-038.

# MS-040 — DRIVE TERVERIFIKASI, JALANKAN MS-038 (22 Des 2026)
Folder Motion Ilustrasi Stok Drive nathanrafael38@gmail.com terverifikasi 23 file: https://drive.google.com/drive/folders/1_Je-n5-I6tyPJoc5g95NmP185Vm6vnkW (20 MP4 MI01-MI20, MI06-MI10 versi v2, + 3 metadata CSV). INSTRUKSI KERJAKAN MS-038 sekarang: ambil MI06-MI10 v2 dari folder itu, upload Adobe 512 metadata+label AI, tanpa Submit final, laporkan per file.

# MS-041 — DAILY RUN 23 DES C222+SEASONAL UPLOAD DRAFT (23 Des 2026)
Flow beres 0 kredit: C222 20/20 download toast, seasonal 10 (S9 lantern UNCONFIRMED, verifikasi file ada di Downloads PC B, jangan re-download tanpa konfirmasi). Metadata microstock/2026-12-23-c222/ adobe 30, vecteezy_dreamstime subset 29 tanpa orang (yu sheng hands Adobe saja). PENTING: cocokkan judul metadata dengan isi gambar/urutan download sebelum upload, betulkan kalau beda. INSTRUKSI KERJAKAN: file di Downloads PC B, pindah folder Day baru, upload draft Adobe 38 (30), Vecteezy+Dreamstime subset 29, label AI semua, TANPA Submit final, stop+lapor CAPTCHA, laporkan per platform ke microstock/UNTUK-MUSE-MICROSTOCK.md. V71-V80 video paket terpisah menyusul.

# MS-042 — MI11-MI20 LOLOS, UPLOAD ADOBE 512 (keputusan Nathan 23 Des 2026)
Nathan: MI11-MI20 lolos semua. File di Drive folder Motion Ilustrasi Stok https://drive.google.com/drive/folders/1_Je-n5-I6tyPJoc5g95NmP185Vm6vnkW + metadata-MI11-MI20.csv. INSTRUKSI KERJAKAN: upload 10 video ke Adobe 512 metadata+label AI, TANPA Submit final, dedupe, laporkan per file. MI01-MI05 tetap ditahan.

# MS-043 — V71-V80 UI VIDEO UPLOAD ADOBE 512 (23 Des 2026)
10 video UI evergreen English text 3840x2160 60fps 8s 35M PASS, file+metadata di Drive folder Motion Ilustrasi Stok https://drive.google.com/drive/folders/1_Je-n5-I6tyPJoc5g95NmP185Vm6vnkW dan metadata microstock/2026-12-23-video-html08/adobe_video_V71-V80.csv. Catatan render upscale dari 1080p, cek ketajaman; render ulang native 4K dari HTML bila perlu. INSTRUKSI KERJAKAN: upload Adobe 512 label AI tanpa Submit final, dedupe, laporkan per file.

# MS-044 — DAILY RUN 25 DES C224+SEASONAL UPLOAD DRAFT (25 Des 2026, paket dibangun ulang 25 Des malam)
Flow PC rumah beres: C224 20 + seasonal 10, file C224_01-20 + S01-S10 ada di workspace Muse microstock/C224/ dan Downloads PC B. Metadata microstock/2026-12-25-c224/: adobe_C224.csv 30 baris, vecteezy_C224_fix.csv 21 baris (tanpa underscore, pakai yang _fix), dreamstime_C224.csv 21 baris, mapping.csv. Subset Vecteezy/Dreamstime 21 tanpa orang; 9 ditahan Adobe saja (C224_01,02,03,04,06,12,16,17,20 — kerumunan/tangan/dancer/ondel-ondel/lion head). CATATAN LIMIT: Adobe 38 kena upload limit (New 203, C223_16-20 + seasonal S01-S10 kemarin masih nunggu) — upload C224 ke Adobe 38 sekuat limit, sisanya antre dan laporkan mana yang belum naik, jangan paksa. INSTRUKSI KERJAKAN: cocokkan judul metadata dengan isi gambar sebelum upload, upload draft Adobe 38 (30), Vecteezy + Dreamstime subset 21, label AI semua, TANPA Submit final, stop+lapor CAPTCHA/verifikasi, laporkan per platform ke microstock/UNTUK-MUSE-MICROSTOCK.md.

# MS-045 — V91-V100 UI VIDEO UPLOAD ADOBE 512 (25 Des 2026)
10 video UI HTML (AI Chatbot, Crypto Wallet, Food Delivery, Travel Booking, Online Learning, Password Manager, Smart Inbox, Cloud Storage, Smart Watch, Social Analytics) 3840x2160 60fps 8 detik ~35,1 Mbps 35,0-35,2MB PASS. File MP4 + CSV ada di Drive folder Motion Ilustrasi Stok akun nathanrafael38@gmail.com https://drive.google.com/drive/folders/1_Je-n5-I6tyPJoc5g95NmP185Vm6vnkW dan metadata microstock/2026-12-25-video-html10/adobe_video_V91-V100.csv. INSTRUKSI KERJAKAN: ambil 10 MP4 dari Drive, upload Adobe 512 metadata+label AI, dedupe lawan New 512, TANPA Submit final, laporkan per file ke microstock/UNTUK-MUSE-MICROSTOCK.md.

# MS-046 — DAILY RUN 26 DES C225+SEASONAL UPLOAD DRAFT (26 Des 2026)
Flow PC rumah beres: 30 file terbaru ditarik dari Downloads\\Buat Claude PC rumah, terverifikasi 2720x1530 semua, di-rename C225_01-20 + S01-S10 di workspace Muse microstock/C225/, mapping.csv berisi nama sumber + sha256. PENTING DUPLIKAT: S10.jpg identik persis S09.jpg (sha256 sama, deer snowy forest ke-download dua kali) — JANGAN upload S10, jadi aset unik 29. Metadata microstock/2026-12-26-c225/: adobe_C225.csv 29 baris (tanpa S10), vecteezy_C225_fix.csv 17 baris (tanpa underscore, pakai yang _fix), dreamstime_C225.csv 17 baris, mapping.csv. Subset Vecteezy/Dreamstime 17 tanpa orang; 12 ditahan Adobe saja (C225_01,02,04,05,06,07,14,15,16,18,19,20 — orang/kerumunan/figur). CATATAN LIMIT: Adobe 38 kena upload limit (New 203) — upload C225 ke Adobe 38 sekuat limit, sisanya antre dan laporkan mana yang belum naik, jangan paksa. INSTRUKSI KERJAKAN: rename file Downloads PC B sesuai mapping.csv, cocokkan judul metadata dengan isi gambar sebelum upload, upload draft Adobe 38 (29 unik), Vecteezy + Dreamstime subset 17, label AI semua (Dreamstime kategori Generative AI), TANPA Submit final, stop+lapor CAPTCHA/verifikasi dan lanjut platform lain, laporkan per platform jumlah berhasil/gagal/antre ke microstock/UNTUK-MUSE-MICROSTOCK.md.

# MS-047 — V101-V110 UI VIDEO UPLOAD ADOBE 512 (26 Des 2026)
10 video UI HTML (Telemedicine, EV Charging, Ride Sharing, Habit Tracker, Recipe App, Meditation Timer, Podcast Player, Project Kanban, Invoice Generator, Home Security) 3840x2160 60fps 8 detik ~35,2 Mbps 35,2-35,3MB PASS. File MP4 + CSV ada di Drive folder Motion Ilustrasi Stok akun nathanrafael38@gmail.com https://drive.google.com/drive/folders/1_Je-n5-I6tyPJoc5g95NmP185Vm6vnkW dan metadata microstock/2026-12-26-video-html11/adobe_video_V101-V110.csv. INSTRUKSI KERJAKAN: ambil 10 MP4 dari Drive, upload Adobe 512 (akun nathanrafael512@gmail.com, login Continue with Google pilih 512) metadata+label AI+fictional, dedupe lawan New 512, TANPA Submit final, stop+lapor CAPTCHA/verifikasi, laporkan per file ke microstock/UNTUK-MUSE-MICROSTOCK.md.


# MS-048 — TAKEOVER: DAILY RUN FULL MUSE, ANTIGRAVITY STOP UPLOAD (keputusan Nathan 26 Des 2026 15:35 WIB)
Nathan: "mulai sekarang full sama lu aja deh daily runnya full, update ke repo kalo lu yang take over".
BERLAKU SEKARANG: Muse take over daily run end-to-end — generate Flow, download, QC, metadata, upload draft + isi metadata portal Adobe 38/512, Vecteezy, Dreamstime, verifikasi per file. Antigravity TIDAK upload lagi, TIDAK apply metadata, TIDAK eksekusi MS-046/MS-047 (C225 + V101-V110) — kedua paket itu dibatalkan dari antrean Antigravity dan diambil alih Muse. Jangan sentuh draft yang metadata-nya kosong; Muse yang beresin dan verifikasi live. Antigravity hanya baca pengumuman ini dan lapor konfirmasi paham ke microstock/UNTUK-MUSE-MICROSTOCK.md, tanpa aksi platform. Final Submit tetap keputusan Nathan per batch. Kotak surat microstock selanjutnya hanya untuk pengumuman/konfirmasi, bukan paket upload, kecuali Nathan perintahkan lain.

# MS-049 — TES INSTALL FLUX.2 KLEIN 4B DI PC B, GENERATE 1 GAMBAR (persetujuan Nathan 27 Des 2026)
Nathan setuju tes install FLUX.2 klein 4B di PC B (DESKTOP-KFB6KDC, RX 580, Windows 10) dan generate 1 gambar pembanding. Muse tidak bisa terminal di PC, jadi Antigravity session Microstock yang eksekusi. Ini pengecualian dari MS-048 khusus tes install lokal ini — BUKAN upload/metadata platform, daily run tetap full Muse.
DETAIL LENGKAP: microstock/2026-12-27-flux2-klein-test/instruksi-tes-flux2-klein-2026-12-27.md
RINGKAS: stable-diffusion.cpp build Vulkan (leejet), model FLUX.2 klein 4B GGUF Q8_0 (fallback Q6_K lalu Q4_K_M kalau OOM), text encoder Qwen3-4B + VAE flux2, offload encoder/VAE ke CPU RAM, vae tiling, 4 steps CFG 1 euler, 1024x1024 atau 1344x768. Prompt tes nomor 1 dari file prompt Leonardo Muse: kue keranjang market stall (detail di file instruksi) + avoid text/logo/watermark/faces. Ukur waktu download, load, generate, total; VRAM/RAM terpakai; ukuran file total; ruang disk sebelum/sesudah (drive C pernah sempit — pilih drive paling lega, JANGAN hapus apa pun tanpa Nathan). Simpan hasil gambar + log di folder jelas, laporkan ke microstock/UNTUK-MUSE-MICROSTOCK.md. JANGAN upload ke stock/Drive, JANGAN bayar/upgrade. STOP dan lapor kalau butuh admin/SmartScreen/verifikasi Nathan.

# MS-050 — TES MCP ANIMASI SERIES INSTAGRAM, 1 EPISODE CERITASUDUTKAMAR (persetujuan Nathan 30 Des 2026)
Nathan setuju tes gabungan MCP gratis lokal buat series Instagram modelan Motion Format. Ini pengecualian MS-048 khusus tes install lokal — BUKAN upload/metadata platform, daily run tetap full Muse.
DETAIL LENGKAP: microstock/2026-12-30-mcp-series-test/instruksi-tes-mcp-series-instagram-2026-12-30.md
RINGKAS: audit source dulu sebelum install apa pun (README+lisensi+script, pin commit, jangan curl|sh buta). Install lokal gratis tanpa API key/bayar: (1) Antigravity Video Studio (github.com/Chandan-14r/antigravity-video-studio — Remotion/Manim/Blender MCP/FFmpeg; cadangan HTML/Remotion + html-render-4k kita kalau repo tidak layak), (2) VoxForge (github.com/AMG555/VoxForge — TTS lokal Piper/Kokoro CPU, kunci 1 suara, laporkan jujur kualitas Bahasa Indonesia, jangan fallback cloud diam-diam), (3) ComfyUI/FLUX.2 klein reference image — pakai hasil MS-049 kalau sudah ada, jangan download dobel. Tes 1 episode vertikal 9:16 1080x1920 15-30dtk karakter ceritasudutkamar konsisten muka/baju, muka tidak ketutup elemen saat gerak, 1 suara tetap, easing/anticipation/settle/idle breathing. QC sampel frame sepanjang gerakan. JANGAN posting Instagram, JANGAN upload stock/Drive, hasil untuk verdict Nathan. Backup config MCP lama sebelum diubah. STOP+lapor kalau butuh admin/UAC/SmartScreen/verifikasi Nathan, jangan bypass. Laporkan audit+install+QC+path hasil ke microstock/UNTUK-MUSE-MICROSTOCK.md.

# MS-051 — STOP EKSPERIMEN MCP SERIES DI ANTIGRAVITY, MUSE AMBIL ALIH LOKAL (keputusan Nathan 30 Des 2026)
Nathan verdict episode tes MS-050: jelek, kaku, gambar aneh. Nathan: "Stop series MCP, balik template kita" + "kalo bisa jalanin di lu aja, kredit antigravity gua bocor kalo gitu".
BERLAKU SEKARANG: Antigravity STOP eksperimen MCP series/animasi (MS-050 selesai, jangan lanjut skala, jangan install MCP baru, jangan remake layered PNG) supaya kredit Antigravity tidak bocor. MCP ringan lokal (Piper TTS Indonesia, render HTML vertikal, metadata) sudah terinstall+tertes di workspace Muse dan dijalankan Muse. Daily run tetap full Muse (MS-048). Antigravity hanya baca + konfirmasi paham ke microstock/UNTUK-MUSE-MICROSTOCK.md, tanpa aksi platform/install. File hasil MS-049/MS-050 di E: PC B biarkan, jangan hapus tanpa Nathan.

# MS-052 — SESSION KHUSUS ANTIGRAVITY: HTML B-ROLL SELEVEL CLAUDE, SAMPEL 3 DULU (keputusan Nathan 31 Des 2026)
Nathan: "next pake antigravity aja buat bikin htmlnya. pake aplikasi antigravity, hasilnya harus kaya claude. bikin 1 session khusus untuk itu"
DETAIL LENGKAP: microstock/2026-12-31-html-broll-session/instruksi-session-html-broll-2026-12-31.md
RINGKAS: buat 1 session Antigravity khusus "HTML B-ROLL" hanya menulis HTML. Pengecualian MS-048/MS-051 khusus ini — BUKAN upload/metadata/portal Adobe/Vecteezy/Dreamstime, daily run+render+Drive+Space+upload draft tetap Muse, Submit Nathan. Standar kayak Claude V131-V140: tiap tema mockup aplikasi/adegan beneran beda komposisi/palet/gerak, DILARANG layout kartu statistik generik judul+3 kartu angka (ditolak Nathan 30 Des), HTML mandiri 3840x2160 loop 8dtk 60fps teks besar, tanpa logo/wajah asli. GATE: kerjakan 3 sampel dulu (V141 Cybersecurity, V145 Telemedicine, V148 Smart Farming), simpan HTML folder jelas drive lega jangan C:, laporkan path ke microstock/UNTUK-MUSE-MICROSTOCK.md, lalu STOP tunggu render Muse + verdict Nathan sebelum 27 sisanya (30 topik+adegan di file detail). Jangan install MCP baru, jangan cron background. STOP+lapor kalau admin/UAC/SmartScreen/verifikasi.
