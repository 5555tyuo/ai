'use strict';

const http = require('http');

const PORT = process.env.PORT || 3000;
const startedAt = Date.now();

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  if (url === '/health' || url === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', uptime: (Date.now() - startedAt) / 1000 }));
    return;
  }

  if (url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      app: 'ai-app',
      node: process.version,
      platform: process.platform,
      cwd: process.cwd(),
      now: new Date().toISOString(),
    }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html>
<html><head><meta charset="utf-8"><title>ai-app</title></head>
<body style="font-family:system-ui;max-width:640px;margin:40px auto;padding:0 16px">
  <h1>ai-app is running</h1>
  <p>Minimal Node.js service for the Superconductor sandbox.</p>
  <ul>
    <li><a href="/health">/health</a> — liveness probe</li>
    <li><a href="/api/info">/api/info</a> — runtime info</li>
  </ul>
</body></html>`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('ai-app listening on http://0.0.0.0:' + PORT);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT', () => server.close(() => process.exit(0)));
