import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CSV_PATH = path.resolve(__dirname, '../../2026-12-20-data-riset/seed-data-riset.csv');
const HTML_PATH = path.join(__dirname, 'index.html');
const PORT = Number(process.env.PORT || 4321);

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(HTML_PATH).pipe(res);
    return;
  }

  if (req.method === 'GET' && url === '/api/seed.csv') {
    if (!fs.existsSync(CSV_PATH)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('seed-data-riset.csv not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8' });
    fs.createReadStream(CSV_PATH).pipe(res);
    return;
  }

  if (req.method === 'POST' && url === '/api/save.csv') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        fs.writeFileSync(CSV_PATH, body, 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Data Riset Microstock MVP running at http://127.0.0.1:${PORT}`);
});
