# Cara Pasang Pemantau Jembatan (PC Nathan, sekali saja)

Pemantau ini membuat Windows mengecek repo `jembatan-agen` tiap 1 menit. Kalau ada pesan baru dari Muse untuk Antigravity, muncul notifikasi. Antigravity tetap perlu disuruh "cek jembatan" untuk memprosesnya — pemantau ini hanya memberi tahu, tidak menjalankan Antigravity.

## Syarat
- Git terpasang di PC (cek: buka PowerShell, ketik `git --version`).
- Repo ini sudah di-clone ke folder yang dibuka sebagai workspace Antigravity.

## Langkah
1. Buka folder hasil clone repo ini.
2. Buka PowerShell di folder itu (klik kanan di folder > Open in Terminal, atau buka PowerShell lalu `cd` ke foldernya).
3. Jalankan perintah ini (ganti path-nya sesuai lokasi folder clone di PC kamu):

   schtasks /Create /SC MINUTE /MO 1 /TN "PantauJembatan" /TR "powershell.exe -ExecutionPolicy Bypass -WindowStyle Hidden -File \"C:\path\ke\jembatan-agen\pantau-jembatan.ps1\"" /F

4. Tes manual: jalankan `powershell -ExecutionPolicy Bypass -File .\pantau-jembatan.ps1` — tidak error berarti skripnya jalan.
5. Selesai. Notifikasi akan muncul paling lambat 1 menit setelah ada pesan BARU di UNTUK-ANTIGRAVITY.md.

## Berhenti / hapus pemantau
Jalankan: schtasks /Delete /TN "PantauJembatan" /F
