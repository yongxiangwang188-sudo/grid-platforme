import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end('method not allowed'); return; }
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  const full = normalize(join(root, path));
  if (!full.startsWith(root)) { res.writeHead(403); res.end('forbidden'); return; }
  try {
    const data = await readFile(full);
    res.writeHead(200, { 'Content-Type': types[extname(path)] ?? 'text/plain' });
    res.end(data);
  } catch (err) {
    res.writeHead(err.code === 'ENOENT' ? 404 : 500);
    res.end(err.code === 'ENOENT' ? 'not found' : 'error');
  }
}).listen(3000, () => console.log('http://localhost:3000'));
