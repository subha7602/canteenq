const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { getMenu } = require('./src/menu');
const { calculateTotal } = require('./src/order');
const { browserScript } = require('./src/bundle');

const INDEX_HTML = path.join(__dirname, 'public', 'index.html');
const BROWSER_JS = browserScript();
const MAX_BODY_BYTES = 100_000;

let nextOrderId = 1;

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
      if (data.length > MAX_BODY_BYTES) {
        reject(new Error('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

function createApp() {
  return http.createServer(async (req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost');

    try {
      if (req.method === 'GET' && pathname === '/health') {
        return sendJson(res, 200, { status: 'ok' });
      }

      if (req.method === 'GET' && pathname === '/api/menu') {
        return sendJson(res, 200, getMenu());
      }

      if (req.method === 'POST' && pathname === '/api/orders') {
        const raw = await readBody(req);
        const body = JSON.parse(raw || '{}');
        const bill = calculateTotal(body.items);
        return sendJson(res, 201, { orderId: nextOrderId++, ...bill });
      }

      if (req.method === 'GET' && pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return fs.createReadStream(INDEX_HTML).pipe(res);
      }

      if (req.method === 'GET' && pathname === '/canteenq.js') {
        res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
        return res.end(BROWSER_JS);
      }

      return sendJson(res, 404, { error: 'Not found' });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => {
    console.log(`CanteenQ is open on http://localhost:${port}`);
  });
}

module.exports = { createApp };
