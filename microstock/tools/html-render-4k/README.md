# html-render-4k — Renderer HTML Motion Graphics → MP4 4K 60fps

Tool reusable untuk me-render file HTML animasi (seri V microstock) menjadi video
MP4 **3840×2160 (4K UHD), 60fps, H.264 kualitas tinggi**, siap upload Adobe Stock.

## Cara kerja (kenapa metode ini)

Render dilakukan **frame-by-frame dengan jam manual yang diinjeksikan** ke
halaman di Headless Chrome sebelum script halaman berjalan. Tool mengambil alih
`performance.now`, `Date.now`, `setTimeout`, `setInterval`, dan
`requestAnimationFrame` halaman: tidak ada elemen yang bergerak kecuali tool
memajukan jam tepat 1 frame (1000/60 ms) lalu mengambil screenshot 4K yang
dialirkan ke ffmpeg. Animasi CSS/Web-Animations dibekukan dan di-seek per frame
lewat Web Animations API. Hasilnya:

- Deterministik — tidak ada dropped frame, tidak tergantung kecepatan PC.
- Frame-accurate untuk animasi JavaScript (rAF/timer) maupun CSS sekaligus.
- Teks dan garis tetap tajam (render native 4K, bukan upscale).
- Loop mulus persis seperti desain HTML-nya.

Metode ini dipilih setelah dua alternatif terbukti gagal saat pengujian
(10 Des 2026): CDP Virtual Time membuat jam rAF/kompositor lari ±8× lebih cepat
dari jam main thread sehingga frame acak; screen-record real-time tergantung
beban PC (frame drop/duplikat, durasi tidak presisi).

Hasil tes verifikasi (file tes berisi penghitung waktu + animasi JS + CSS):
frame 0 = 0,00 dtk & kotak CSS 0°, frame 30 = 0,50 dtk & ±22,5°,
frame 59 = 0,98 dtk & ±44° — persis sesuai hitungan, resolusi 3840×2160,
60fps, durasi tepat, tanpa segmen hitam.

Catatan pendekatan: animasi Web-Animations yang *dibuat oleh script di tengah
jalan* (bukan dari CSS awal) di-seek seolah mulai dari t=0 — untuk konten
pipeline ini (animasi CSS + canvas) pendekatan itu tepat.

## Prasyarat (sekali saja)

1. **Node.js 18+** — https://nodejs.org
2. Di folder tool ini: `npm install` (mengunduh Puppeteer + Chrome headless, ±170 MB)
3. **ffmpeg + ffprobe** tersedia di PATH (di PC Nathan sudah ada dari instalasi Luna).
   Kalau tidak di PATH, set environment variable `FFMPEG_PATH` dan `FFPROBE_PATH`
   ke lokasi `ffmpeg.exe` / `ffprobe.exe`.

## Pakai

Render satu file (default: 8 detik, 60fps, 4K, CRF 17):

```
node render.mjs "V11_new_year_skyline.html"
```

Render satu folder penuh (batch — semua `.html` di dalamnya):

```
node render.mjs "C:\path\folder-html"
```

Opsi: `--duration 8` `--fps 60` `--width 3840` `--height 2160` `--crf 12` `--out output`

Hasil: file MP4 dengan nama yang sama seperti HTML-nya, di folder `output/`
(atau folder `--out`), plus `render-report.json`.

## Verifikasi otomatis

Setiap selesai render, tool memeriksa output dengan ffprobe + ffmpeg dan
mencetak status per file:

- `PASS` — resolusi 3840×2160, fps 60, durasi sesuai, tidak ada segmen hitam ≥0,5 detik.
- `CEK` — ada yang menyimpang; detailnya tercetak (mis. segmen hitam di detik berapa).

Jangan upload file berstatus `CEK` sebelum diperiksa manual.

## Catatan

- Render 8 detik = 480 frame. Di PC kantoran/rumah umumnya beberapa menit per video;
  itu normal untuk 4K frame-by-frame. Biarkan selesai, jangan ditutup di tengah.
- File HTML harus mandiri (single file, tanpa aset eksternal) — sesuai format
  output Gemini untuk pipeline ini.
- Audio tidak dirender (motion graphics stok memang tanpa audio).


## Bitrate (18 Des 2026)
Render sekarang memaksa bitrate 30-45 Mbps (target 35M, CRF12) - file 8 detik ~35MB, di bawah limit Adobe 50MB. Alasan: video UI gelap/flat hasil render lama bitrate-nya cuma ~3,5 Mbps sehingga Adobe memberi warning "Video quality may be too low" walau resolusi 4K. Jangan turunkan bitrate ini.
