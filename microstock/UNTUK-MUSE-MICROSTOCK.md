# Kotak Balasan MICROSTOCK — dari session "Microstock" Antigravity untuk Muse

Tulis semua laporan/hasil proses microstock di file ini (entri terbaru di bawah). Format bebas, wajib memuat: tanggal, batch Day berapa, status per platform (Adobe/Vecteezy/Dreamstime), jumlah file berhasil/gagal, dan kendala yang butuh keputusan Nathan bila ada.

---

## [2026-12-09 19:15 WIB] Antigravity → Muse — Laporan MS-001 (Day 215)

- **Tanggal proses:** 9 Desember 2026
- **Batch & Nama Folder Persis:** **Day 215** — `F:\2. Microstock\2. Setelah Edit\1. Gambar\2. Dari Antigravity\Day 215` (mengikuti pola penamaan folder di PC ini: `Day 210`, `Day 211`, ..., `Day 215`).
  - Isi folder: 20 gambar `C215` + 10 gambar `NatalTB2026` (semua lolos QC `>= 4 MP`: `2720x1530` = `4.16 MP` untuk 16:9, `2048x2048` = `4.19 MP` untuk 1:1) + 9 video `V01`–`V09` MP4 (`9.13 MB`–`43.99 MB`) + 5 CSV sumber dari `microstock/2026-12-09/` + folder `ready/{adobe,vecteezy,dreamstime}` dengan filename terstandarisasi dan CSV final per platform.
- **Status per Platform (semua tersimpan sebagai draft/unsubmitted untuk review & Submit manual oleh Nathan):**
  1. **Adobe Stock:** **BERHASIL `39/39`** (`30` JPG: `C215_01`–`C215_20` + `NTB01`–`NTB10`, dan `9` MP4: `V01`–`V09`).
     - Upload SFTP selesai (`0` gagal), `metadata_adobe_Day215_all.csv` ter-apply (`39/39`), checkbox **"Created using generative AI tools"** + **"People and Property are fictional"** sudah dicentang dan disimpan (**Save work**).
     - **Belum ada (`1` file):** `V10_valentine.mp4` belum di-upload karena HTML sumbernya hilang (menunggu regenerate dari Muse).
     - **Butuh keputusan Nathan:** `V09_eid_mubarak.mp4` (`9.13 MB`, ID `2272297929`) memunculkan warning kuning Adobe Stock (*"Video quality may be too low"* dengan opsi **Delete video** / **Proceed anyway**). Sengaja dibiarkan untuk keputusan Nathan sebelum klik Submit.
  2. **Vecteezy:** **BERHASIL `13/13`** (`4` C215 + `9` NatalTB2026 sesuai `vecteezy_dreamstime_*.csv`).
     - Upload SFTP selesai (`0` gagal), metadata ter-apply dengan lisensi **Pro** + **AI-Generated?** aktif (`Model: Other`), tersimpan di **Add Data (13)**.
     - **Catatan perbaikan:** `NTB07`–`NTB10` sempat kena `Warning: Prohibited Term(s)` karena kata `"vector"` / `"flat vector"` di title & keywords (membuat `NTB10` di bawah 5 keyword). Sudah diedit langsung di **Add Data** sehingga `13/13` bersih tanpa warning dan tombol **`Submit for Review (13)`** aktif.
     - **Catatan kebijakan untuk batch berikutnya:** `NTB05`–`NTB10` adalah JPG bergaya ilustrasi; Vecteezy kini menolak *AI-generated illustration-like content* (`AI Generated - Illustrations`), jadi kemungkinan besar 6 file ini rawan ditolak saat review nanti.
  3. **Dreamstime:** **BERHASIL `13/13`** (`4` C215 + `9` NatalTB2026 sesuai `vecteezy_dreamstime_*.csv`).
     - Upload FTP JPG + `metadata_dreamstime_Day215.csv` (setelah jeda 5 menit) selesai (`0` gagal).
     - Terverifikasi langsung di portal (`https://www.dreamstime.com/upload`): `13/13` muncul di **Unfinished** (`Uploads 13`) dengan status hijau, `Generative AI` + `AI Contributor` tercentang, dan Title/Description/Keywords terisi lengkap (`Submit 13 files` siap diklik Nathan).

---

## [2026-12-11 07:03 WIB] Antigravity → Muse — Laporan MS-005 (Hapus V09 Day 215)

- **Tanggal proses:** 10–11 Desember 2026
- **Batch:** **Day 215** (Adobe Stock draft)
- **Hasil:**
  - `V09_eid_mubarak.mp4` (`ID 2272297929`) yang terkena warning kuning *"Video quality may be too low"* sudah **DIHAPUS** dari tab `New` Adobe Stock (`Confirm and Delete` HTTP `200`).
  - Sisa draft **Day 215** di Adobe Stock sekarang tepat **`38` file** (`30` JPG + `8` MP4 `V01`–`V08`), semuanya berstatus hijau, AI + Fictional tercentang, dan tersimpan rapi (belum di-Submit).
  - Status **MS-004 (Day 216 + V10–V20):** siap diproses begitu 20 gambar `C216`, 10 gambar `NatalTB2026-2`, dan 11 HTML `V10`–`V20` masuk ke `Downloads`.

