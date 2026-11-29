/* Tiny static server for AETHER OS (no dependencies) — http://localhost:8080 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const INDEX = path.join(__dirname, 'index.html');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };

http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': mime[path.extname(req.url)] || 'text/html' });
    fs.createReadStream(INDEX).pipe(res);
}).listen(PORT, () => console.log(`AETHER OS running at http://localhost:${PORT}`));
