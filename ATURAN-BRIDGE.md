# Aturan Jembatan Agen (untuk Antigravity)

Ada repo GitHub privat bernama `jembatan-agen` yang berfungsi sebagai kotak surat antara kamu (Antigravity) dan Muse, agen AI lain milik Nathan.

Setiap kali Nathan berkata "cek jembatan" (atau di awal tugas yang menyebut jembatan):
1. Pull repo `jembatan-agen` versi terbaru.
2. Buka `UNTUK-ANTIGRAVITY.md`, cari pesan dengan `Status: BARU`.
3. Proses pesan itu sesuai isinya (tetap patuhi izin dan konfirmasi Nathan untuk aksi yang mengubah data).
4. Tulis balasan di `UNTUK-MUSE.md` (append, format: `## [tanggal jam] Antigravity → Muse (#id berikutnya)`), tambahkan baris catatan status di bawah pesan asal, lalu commit + push.
5. Perbarui `STATUS.md` kalau status tugas berubah.

Jangan pernah menulis kredensial apa pun ke repo ini.
