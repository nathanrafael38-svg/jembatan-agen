// Upscale video stok ke 3840x2160 high-bitrate agar lolos warning kualitas Adobe.
// Usage: node upscale.mjs file.mp4 [folder]  -> output/ *_4K.mp4
import {execFileSync,spawnSync} from 'node:child_process';
import fs from 'node:fs';import path from 'node:path';
const FF=process.env.FFMPEG_PATH||'ffmpeg', FP=process.env.FFPROBE_PATH||'ffprobe';
const args=process.argv.slice(2); if(!args.length){console.error('Usage: node upscale.mjs <file|folder>');process.exit(1)}
let files=[]; for(const a of args){const s=fs.statSync(a); if(s.isDirectory()) files.push(...fs.readdirSync(a).filter(f=>/\.(mp4|mov)$/i.test(f)).map(f=>path.join(a,f))); else files.push(a)}
fs.mkdirSync('output',{recursive:true});
for(const f of files){
 const probe=JSON.parse(execFileSync(FP,['-v','quiet','-print_format','json','-show_streams','-show_format',f]).toString());
 const v=probe.streams.find(s=>s.codec_type==='video');
 const out=path.join('output',path.basename(f).replace(/\.(mp4|mov)$/i,'')+'_4K.mp4');
 // Lanczos + unsharp + grain halus; bitrate DIPAKSA 40-80M (video UI gelap/flat bitrate aslinya cuma ~3.5M -> warning Adobe)
 const vf='scale=3840:2160:flags=lanczos+accurate_rnd,unsharp=5:5:0.6:5:5:0.0,noise=alls=4:allf=t,format=yuv420p';
 const r=spawnSync(FF,['-y','-i',f,'-vf',vf,'-c:v','libx264','-preset','medium','-b:v','50M','-minrate','40M','-maxrate','80M','-bufsize','160M','-profile:v','high','-level','5.1','-movflags','+faststart','-c:a','aac','-b:a','192k',out],{stdio:'inherit'});
 if(r.status!==0){console.log('CEK',f);continue}
 const p2=JSON.parse(execFileSync(FP,['-v','quiet','-print_format','json','-show_streams','-show_format',out]).toString());
 const v2=p2.streams.find(s=>s.codec_type==='video');
 const mb=(fs.statSync(out).size/1048576).toFixed(1);
 const pass=v2.width===3840&&v2.height===2160;
 console.log(`${pass?'PASS':'CEK'} ${path.basename(f)} ${v.width}x${v.height} -> ${v2.width}x${v2.height} ${mb}MB ${out}`);
}
