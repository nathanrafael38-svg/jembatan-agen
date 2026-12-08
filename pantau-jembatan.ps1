# pantau-jembatan.ps1 - Pemantau Jembatan Agen (sisi PC Nathan)
# Jalan otomatis tiap 1 menit via Task Scheduler (lihat INSTAL-PEMANTAU.md).
# Tugasnya: git pull repo ini, lalu kalau ada pesan "Status: BARU" untuk Antigravity,
# tampilkan notifikasi Windows. Skrip ini TIDAK menjalankan Antigravity dan TIDAK
# mengubah apa pun selain menarik (pull) perubahan terbaru.

$ErrorActionPreference = 'SilentlyContinue'
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repo

git pull --quiet 2>$null

$inbox = Join-Path $repo 'UNTUK-ANTIGRAVITY.md'
if (-not (Test-Path $inbox)) { exit 0 }
if (-not (Select-String -Path $inbox -Pattern 'Status: BARU' -Quiet)) { exit 0 }

# Hindari notifikasi berulang untuk pesan yang sama: catat hash isi file terakhir.
$stateFile = Join-Path $repo '.pantau-state.txt'
$hash = (Get-FileHash $inbox -Algorithm MD5).Hash
if ((Test-Path $stateFile) -and ((Get-Content $stateFile -Raw).Trim() -eq $hash)) { exit 0 }
Set-Content -Path $stateFile -Value $hash

Add-Type -AssemblyName System.Windows.Forms
$notify = New-Object System.Windows.Forms.NotifyIcon
$notify.Icon = [System.Drawing.SystemIcons]::Information
$notify.Visible = $true
$notify.ShowBalloonTip(15000, 'Jembatan Agen', 'Ada pesan BARU dari Muse untuk Antigravity. Buka Antigravity dan bilang: cek jembatan', [System.Windows.Forms.ToolTipIcon]::Info)
Start-Sleep -Seconds 16
$notify.Dispose()
