import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const types = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8' };
createServer(async (req, res) => {
  const path = new URL(req.url, 'http://local').pathname;
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  if (path === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok');
    return;
  }
  const file = path === '/' ? '/index.html' : path;
  if (file !== '/index.html' && !/^\/assets\/[a-zA-Z0-9_.-]+\.(?:js|css)$/.test(file)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' }).end('frontend: not found');
    return;
  }
  try {
    const bytes = await readFile(new URL('./dist' + file, import.meta.url));
    res.writeHead(200, { 'Content-Type': types[file.split('.').at(-1)] });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' }).end('frontend: not found');
  }
}).listen(Number(process.env.PORT || 8080), '0.0.0.0');
