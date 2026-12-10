@echo off
REM Render semua file .html di folder yang di-drag ke file .bat ini menjadi MP4 4K 60fps.
REM Cara pakai: drag folder berisi file .html ke render-batch.bat, atau jalankan:
REM   render-batch.bat "C:\path\folder-html"
cd /d "%~dp0"
if "%~1"=="" (
  echo Seret folder berisi file .html ke file ini, atau beri path folder sebagai argumen.
  pause
  exit /b 1
)
node render.mjs "%~1"
pause
