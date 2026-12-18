# upscale-video-4k
Tool resmi upscale video stok (Yuna 1080p dll) ke 3840x2160 agar warning Adobe "Video quality may be too low" hilang.
Butuh Node 18+ dan ffmpeg/ffprobe di PATH (atau FFMPEG_PATH/FFPROBE_PATH).
Usage: `node upscale.mjs file.mp4` atau `node upscale.mjs folder` -> `output/*_4K.mp4`
Metode: lanczos upscale + unsharp ringan + grain halus, H.264 CRF14 maxrate 80M, 30fps, faststart. Verifikasi ffprobe PASS/CEK per file; CEK jangan upload.
Catatan: upscale tidak menambah detail asli; tujuannya memenuhi syarat resolusi/bitrate Adobe. Bila warning tetap muncul setelah 4K, laporkan file-nya, jangan Proceed anyway massal.
