# MS-049 — Tes Install FLUX.2 Klein 4B di PC B (27 Des 2026)

Persetujuan Nathan 27 Des 2026: "Tes install FLUX.2 klein di PC B, generate 1 gambar."
PC target: DESKTOP-KFB6KDC (PC rumah), GPU AMD RX 580, Windows 10.
Muse tidak bisa terminal di PC, jadi Antigravity session Microstock yang eksekusi.
Ini pengecualian MS-048 khusus tes install lokal — bukan upload/metadata platform. Daily run tetap full Muse.

## Tujuan
Buktikan FLUX.2 klein 4B bisa jalan lokal gratis di RX 580, ukur kecepatan aslinya,
hasil 1 gambar untuk dibandingkan Nathan lawan Google Flow / Leonardo sebelum keputusan apa pun.

## Stack yang dipakai
1. Engine: stable-diffusion.cpp (leejet) build Vulkan. RX 580 = Polaris, jalur CUDA/ROCm tidak dipakai; Vulkan yang jalan.
   - Pakai release/build Vulkan resmi leejet kalau ada; kalau harus build sendiri dan butuh admin/installer besar, STOP dan lapor dulu.
   - GGUF FLUX untuk stable-diffusion.cpp pakai sumber leejet, JANGAN city96 (city96 khusus ComfyUI, error di sd.cpp).
2. Model: FLUX.2 klein 4B GGUF Q8_0 dulu.
   - Fallback berurutan kalau OOM: Q6_K, lalu Q4_K_M. Catat quant yang akhirnya berhasil.
   - Lisensi FLUX.2 klein 4B = Apache 2.0, aman komersial. Jangan pakai FLUX.1 dev / FLUX.2 dev (non-commercial).
3. Text encoder: Qwen3-4B (versi yang kompatibel stable-diffusion.cpp untuk FLUX.2 klein).
4. VAE: flux2 VAE.
5. Setting generate: 4 steps, CFG 1.0, sampler euler, vae tiling WAJIB,
   offload text encoder + VAE ke CPU RAM (VRAM 8GB RX 580 untuk diffusion model saja).
6. Resolusi: 1024x1024, atau 1344x768 kalau mau 16:9. Pilih satu, catat yang dipakai.

## Prompt tes (nomor 1 file prompt Leonardo Muse, bahasa Inggris)
Photorealistic close-up of kue keranjang sticky rice cakes stacked in banana-leaf baskets at a traditional Indonesian market stall, soft morning sunlight from the left, shallow depth of field, red lantern bokeh in the background, rich warm tones, editorial food photography, copy space on the right side. Avoid: text, words, letters, numbers, logo, watermark, signature, brand name, people faces, plastic packaging, price tags, distorted hands, extra fingers, blurry, low resolution, noisy, oversaturated, cropped main subject.

## Disk — hati-hati
- Drive C PC rumah pernah sempit (dibersihkan ~6GB pada 23 Des 2026).
- Cek ruang kosong semua drive DULU, install + model di drive paling lega.
- Catat ruang disk sebelum dan sesudah, ukuran total semua file yang di-download/install.
- JANGAN hapus file apa pun untuk mengosongkan ruang tanpa persetujuan Nathan.
  Kalau tidak ada drive yang cukup lega, STOP dan lapor angka ruang kosongnya.

## Yang diukur dan dilaporkan
Lapor ke `microstock/UNTUK-MUSE-MICROSTOCK.md`:
1. Quant model yang berhasil jalan (Q8_0 / Q6_K / Q4_K_M) + ukuran tiap file (model, encoder, VAE, engine).
2. Waktu download total, waktu load model, waktu generate 1 gambar, waktu total dari perintah sampai file jadi.
3. VRAM dan RAM terpakai saat generate (puncak kalau bisa).
4. Ruang disk sebelum/sesudah + drive yang dipakai.
5. Path folder install dan path file hasil gambar + log.
6. Error/OOM yang ditemui dan fallback yang dipakai, apa adanya.
7. Kesimpulan singkat: layak/tidak untuk batch harian di RX 580 berdasarkan waktu per gambar.

## Simpan hasil
- Folder jelas, misal `<drive>:\flux2-klein-test\` berisi engine, models, output, log.
- Hasil gambar 1 file + log generate disimpan di folder itu, path-nya dilaporkan.

## Larangan / stop
- JANGAN upload hasil ke platform stock mana pun, JANGAN upload ke Google Drive.
- JANGAN bayar, upgrade, atau beli token/top-up apa pun.
- STOP dan lapor kalau butuh hak admin, SmartScreen/antivirus memblokir, atau verifikasi yang butuh Nathan.
- Jangan ubah driver GPU, jangan install ROCm/CUDA.
