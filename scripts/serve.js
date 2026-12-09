// A small static server for trying the website locally the way GitHub Pages serves it: under /turnaround/,
// with the right file types and the site's own 404 page.
// usage: node scripts/serve.js [port] [dir]     then open http://localhost:8080/turnaround/
const fs = require('fs');
const path = require('path');
const http = require('http');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.apk': 'application/vnd.android.package-archive'
};
function serve(dir, port = 8080, base = '/turnaround/') {
  const root = path.resolve(dir);
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    if (base !== '/' && (url.pathname === '/' || url.pathname === base.slice(0, -1))) { res.writeHead(302, { Location: base }); return res.end(); }
    let rel = url.pathname.startsWith(base) ? decodeURIComponent(url.pathname.slice(base.length)) : null;
    let file = rel === null ? null : path.join(root, rel);
    if (file && !file.startsWith(root)) file = null;
    if (file && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    const ok = file && fs.existsSync(file);
    const send = ok ? file : path.join(root, '404.html');
    res.writeHead(ok ? 200 : 404, { 'Content-Type': TYPES[path.extname(send)] || 'application/octet-stream', 'Cache-Control': 'max-age=0', 'Access-Control-Allow-Origin': '*' });
    fs.createReadStream(send).pipe(res);
  });
  return new Promise(r => server.listen(port, '127.0.0.1', () => r(server)));
}
if (require.main === module) {
  const port = +(process.argv[2] || 8080), dir = process.argv[3] || path.join(__dirname, '..', 'site');
  serve(dir, port).then(s => console.log(`serving ${dir} at http://localhost:${s.address().port}/turnaround/`));
}
module.exports = { serve };
