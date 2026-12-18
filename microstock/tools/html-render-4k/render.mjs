// html-render-4k — Render file HTML motion graphics menjadi MP4 3840x2160 (4K UHD) 60fps.
// Metode: Headless Chrome + JAM MANUAL yang diinjeksikan ke halaman sebelum script
// halaman jalan. performance.now/Date.now/setTimeout/setInterval/requestAnimationFrame
// diambil alih: tidak ada yang bergerak kecuali tool memajukan jam tepat 1 frame
// (1000/60 ms) lalu mengambil screenshot. Animasi CSS/Web-Animations dibekukan dan
// di-seek per frame lewat Web Animations API. Hasilnya deterministik penuh: tidak ada
// dropped frame, tidak tergantung kecepatan mesin, teks tajam native 4K.
// (CDP Virtual Time TIDAK dipakai: jam rAF/kompositornya terbukti lari ~8x lebih cepat
// dari jam main thread di Chrome headless modern — terverifikasi di test-loop.)
// Frame PNG dialirkan (pipe) ke ffmpeg dan di-encode H.264 kualitas tinggi.
//
// Pakai:
//   node render.mjs <file.html> [--duration 8] [--fps 60] [--crf 12] [--out folder]
//   node render.mjs <folder>     (render semua .html di folder itu, mode batch)
// Prasyarat: Node.js 18+, `npm install` sekali, ffmpeg tersedia di PATH
// (atau set env FFMPEG_PATH / FFPROBE_PATH ke lokasi ffmpeg.exe/ffprobe.exe).

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help')) {
  console.log('Pakai: node render.mjs <file.html|folder> [--duration 8] [--fps 60] [--width 3840] [--height 2160] [--crf 12] [--out folder]');
  process.exit(args.length === 0 ? 1 : 0);
}
const opt = (name, def) => {
  const i = args.indexOf('--' + name);
  return i >= 0 ? args[i + 1] : def;
};
const input = args[0];
const duration = parseFloat(opt('duration', '8'));
const fps = parseInt(opt('fps', '60'), 10);
const width = parseInt(opt('width', '3840'), 10);
const height = parseInt(opt('height', '2160'), 10);
const crf = opt('crf', '12');
const outDir = path.resolve(opt('out', 'output'));
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const FFPROBE = process.env.FFPROBE_PATH || 'ffprobe';

const files = fs.statSync(input).isDirectory()
  ? fs.readdirSync(input).filter(f => f.toLowerCase().endsWith('.html')).sort().map(f => path.join(input, f))
  : [input];
if (files.length === 0) { console.error('Tidak ada file .html ditemukan.'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });

const frameMs = 1000 / fps;
const totalFrames = Math.round(duration * fps);

function run(cmd, cmdArgs, inputBuffer = null) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, cmdArgs, { stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', d => out += d);
    p.stderr.on('data', d => err += d);
    p.on('error', reject);
    p.on('close', code => resolve({ code, out, err }));
    if (inputBuffer) { p.stdin.write(inputBuffer); }
    p.stdin.end();
  });
}

async function verify(file) {
  const probe = await run(FFPROBE, ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,avg_frame_rate,duration', '-of', 'json', file]);
  let info = {};
  try {
    const s = JSON.parse(probe.out).streams[0];
    const [n, d] = (s.avg_frame_rate || '0/1').split('/').map(Number);
    info = { width: s.width, height: s.height, fps: d ? +(n / d).toFixed(2) : 0, duration: +(+s.duration || 0).toFixed(2) };
  } catch { info = { error: 'ffprobe gagal membaca output' }; }
  const bd = await run(FFMPEG, ['-i', file, '-vf', 'blackdetect=d=0.5:pix_th=0.10', '-an', '-f', 'null', '-']);
  const black = [...bd.err.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)]
    .map(m => `${m[1]}s-${m[2]}s`);
  return { ...info, blackSegments: black };
}

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--hide-scrollbars', '--mute-audio', '--force-color-profile=srgb', '--disable-dev-shm-usage'],
});
console.log(`Browser siap. ${files.length} file, ${totalFrames} frame/video (${width}x${height} @${fps}fps, ${duration}s)`);

const report = [];
for (const file of files) {
  const name = path.basename(file, path.extname(file));
  const outFile = path.join(outDir, name + '.mp4');
  process.stdout.write(`\n[${name}] rendering...`);
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  // Injeksi jam manual SEBELUM script halaman jalan.
  await page.evaluateOnNewDocument(() => {
    let vt = 0;
    let rafId = 0; const rafQueue = new Map();
    const origRAF = window.requestAnimationFrame.bind(window);
    const epoch = Date.now();
    window.__origRAF = origRAF;
    performance.now = () => vt;
    Date.now = () => epoch + vt;
    window.requestAnimationFrame = cb => { const id = ++rafId; rafQueue.set(id, cb); return id; };
    window.cancelAnimationFrame = id => { rafQueue.delete(id); };
    let timerId = 0; const timers = new Map();
    window.setTimeout = (cb, ms = 0, ...a) => { const id = ++timerId; timers.set(id, { due: vt + (+ms || 0), cb, a, interval: 0 }); return id; };
    window.setInterval = (cb, ms = 0, ...a) => { const id = ++timerId; timers.set(id, { due: vt + (+ms || 0), cb, a, interval: +ms || 0 }); return id; };
    window.clearTimeout = id => { timers.delete(id); };
    window.clearInterval = id => { timers.delete(id); };
    window.__step = (T) => {
      vt = T;
      for (let guard = 0; guard < 100000; guard++) {
        let hit = null;
        for (const [id, t] of timers) if (t.due <= vt && (!hit || t.due < hit.t.due)) hit = { id, t };
        if (!hit) break;
        if (hit.t.interval > 0) hit.t.due += hit.t.interval; else timers.delete(hit.id);
        try { hit.t.cb(...hit.t.a); } catch (e) { console.error(e); }
      }
      const cbs = [...rafQueue.values()]; rafQueue.clear();
      for (const cb of cbs) { try { cb(vt); } catch (e) { console.error(e); } }
    };
  });
  await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'load', timeout: 60000 });
  // Bekukan semua animasi CSS/Web-Animations dan kembalikan ke titik awalnya (t=0).
  await page.evaluate(() => {
    for (const a of document.getAnimations()) {
      try { a.pause(); a.currentTime = 0; } catch {}
    }
  });

  const ff = spawn(FFMPEG, ['-y', '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(fps),
    '-i', '-', '-an', '-vf', 'noise=alls=4:allf=t', '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf), '-b:v', '60M', '-minrate', '50M', '-maxrate', '100M', '-bufsize', '200M',
    '-pix_fmt', 'yuv420p', '-r', String(fps), '-movflags', '+faststart', outFile],
    { stdio: ['pipe', 'ignore', 'pipe'] });
  let ffErr = '';
  ff.stderr.on('data', d => ffErr += d);

  for (let f = 0; f < totalFrames; f++) {
    const T = f * frameMs;
    await page.evaluate((t) => {
      window.__step(t);
      for (const a of document.getAnimations()) {
        try { if (a.playState !== 'paused') a.pause(); a.currentTime = t * (a.playbackRate || 1); } catch {}
      }
    }, T);
    // Beri compositor 2 frame asli untuk mempresentasikan state terbaru.
    await page.evaluate(() => new Promise(r => window.__origRAF(() => window.__origRAF(r))));
    const shot = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(shot)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 60 === 0) process.stdout.write(` ${f}`);
  }
  ff.stdin.end();
  const ffCode = await new Promise(r => ff.on('close', r));
  await page.close();
  if (ffCode !== 0) {
    console.log(`\n[${name}] FFMPEG GAGAL (exit ${ffCode}): ${ffErr.slice(-500)}`);
    report.push({ name, status: 'FAIL-ffmpeg' });
    continue;
  }
  const v = await verify(outFile);
  const sizeMB = +(fs.statSync(outFile).size / 1048576).toFixed(2);
  const okRes = v.width === width && v.height === height;
  const okFps = Math.abs((v.fps || 0) - fps) < 0.1;
  const okDur = Math.abs((v.duration || 0) - duration) < 0.15;
  const okBlack = (v.blackSegments || []).length === 0;
  const status = okRes && okFps && okDur && okBlack ? 'PASS' : 'CEK';
  console.log(`\n[${name}] ${status} — ${v.width}x${v.height}, ${v.fps}fps, ${v.duration}s, ${sizeMB} MB` +
    (okBlack ? '' : `, segmen hitam: ${v.blackSegments.join(', ')}`));
  report.push({ name, file: outFile, sizeMB, ...v, status });
}

await browser.close();
const reportPath = path.join(outDir, 'render-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log(`\nSelesai. Laporan: ${reportPath}`);
