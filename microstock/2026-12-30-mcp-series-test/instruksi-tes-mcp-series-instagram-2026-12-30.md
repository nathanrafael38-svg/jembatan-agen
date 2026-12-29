# MS-050 — TES MCP ANIMASI SERIES INSTAGRAM (persetujuan Nathan 30 Des 2026)

Nathan: "boleh coba tes dulu" — tes gabungan MCP gratis lokal buat bikin series
Instagram modelan Motion Format (template motion ilustrasi 2D), karakter
ceritasudutkamar. Ini pengecualian MS-048 khusus tes install lokal ini —
BUKAN upload/metadata platform, daily run tetap full Muse.

## Target tes (1 episode saja, jangan skala)
- 1 episode vertikal 9:16 (1080x1920), 15–30 detik, MP4.
- 1 karakter ceritasudutkamar terkunci: muka/baju/warna sama persis dari awal
  sampai akhir, muka TIDAK ketutup elemen apa pun saat bergerak (rambut, prop,
  caption semua di belakang/bawah muka).
- 1 suara tetap untuk karakter itu (simpan nama voice + setting-nya, jangan
  ganti di tengah tes).
- Gerakan: easing di semua move, anticipation + settle, idle breathing/blink,
  secondary motion prop/baju. Jangan kaku.
- Isi episode contoh (boleh ganti teks, struktur sama): karakter di sudut kamar
  malam hujan, mug teh, teks reflektif singkat Bahasa Indonesia, tutup kartu
  komentar. Teks jangan menutup muka.
- JANGAN posting Instagram, JANGAN upload stock/Drive. Hasil tes untuk verdict
  Nathan dulu.

## 3 komponen yang dites (semua gratis + lokal, tanpa API key, tanpa bayar)
1. **Animasi — Antigravity Video Studio**
   Repo kandidat: https://github.com/Chandan-14r/antigravity-video-studio
   (Remotion + Manim + Blender MCP + FFmpeg, MCP lokal untuk Antigravity).
   Catatan lisensi: Remotion gratis untuk individu/tim ≤3 orang; Manim MIT;
   Blender GPL. Kalau repo ini tidak ketemu/tidak layak setelah audit, laporkan
   dan pakai jalur cadangan yang sudah terbukti: HTML/Remotion lokal +
   tools html-render-4k kita — jangan asal ganti repo lain tanpa lapor.
2. **Suara — VoxForge**
   Repo kandidat: https://github.com/AMG555/VoxForge
   (MCP TTS lokal, Piper ONNX + Kokoro-82M jalan CPU).
   Kunci 1 voice untuk karakter. Laporkan jujur kualitas Bahasa Indonesianya
   (Piper/Kokoro Indonesia terbatas) — JANGAN diam-diam fallback ke cloud
   (Edge-TTS/API berbayar) tanpa persetujuan Nathan.
3. **Gambar/background — ComfyUI + FLUX.2 klein (reference image)**
   Pakai hasil MS-049 kalau sudah terinstall (stable-diffusion.cpp Vulkan
   FLUX.2 klein 4B di PC B RX 580) — jangan download dobel model yang sama.
   Bikin 1 character sheet referensi (depan, 3/4, ekspresi) dan pakai sebagai
   reference untuk background/scene, bukan prompt teks doang.
   Kalau ComfyUI di AMD Windows mentok, jalur stable-diffusion.cpp MS-049
   cukup untuk tes ini; laporkan mentoknya di mana.

## Aturan wajib sebelum install (audit source dulu)
- Baca README + lisensi + script install tiap repo SEBELUM menjalankan apa pun.
  Cek: siapa pemilik repo, umur repo, lisensi, script download dari mana,
  ada tidaknya permintaan API key/telemetry/kirim data keluar.
- Pin commit yang dipakai, catat di laporan. Jangan jalankan curl|sh / script
  install membabi buta; baca isinya dulu.
- Gratis lokal saja: tidak ada bayar, tidak ada API key, tidak ada trial
  berbayar, tidak ada login akun baru.
- STOP dan lapor kalau butuh admin/UAC/SmartScreen/verifikasi Nathan.
  Jangan bypass.
- Pilih drive paling lega (C pernah sempit), catat ruang sebelum/sesudah,
  JANGAN hapus apa pun tanpa Nathan.
- Config MCP Antigravity: backup config lama dulu sebelum diubah, catat
  server apa saja yang ditambah, biar bisa dibalikin.

## Urutan kerja
1. Audit 3 repo di atas, laporkan singkat hasil audit sebelum install besar.
2. Install satu-satu, tes nyala MCP-nya di Antigravity (list tools kebaca).
3. Kunci karakter (character sheet) + kunci suara (1 voice, 1 kalimat tes).
4. Bikin 1 episode 9:16 sesuai target di atas, render lokal.
5. QC sendiri: sampel frame sepanjang gerakan (bukan still doang) — muka
   ketutup atau tidak, karakter drift atau tidak, suara konsisten, teks
   terbaca, tidak ada black frame.
6. Simpan hasil + log di folder jelas di PC, laporkan path-nya.

## Laporan balik (ke microstock/UNTUK-MUSE-MICROSTOCK.md)
- Hasil audit per repo: lisensi, commit pin, aman/tidak + alasan.
- Terinstall apa saja, ukuran total, ruang disk sebelum/sesudah, waktu install.
- MCP kebaca di Antigravity atau tidak, tools apa saja yang jalan.
- Karakter: character sheet jadi atau tidak, konsistensi muka/baju.
- Suara: voice yang dikunci, kualitas Bahasa Indonesia jujur (bagus/kaku/
  aksen asing), contoh file audio.
- Episode tes: path file, durasi, resolusi, hasil QC frame, yang masih kaku/
  jelek menurut penilaianmu sendiri.
- Blocker apa pun persis di titiknya. Jangan klaim beres kalau belum render.
