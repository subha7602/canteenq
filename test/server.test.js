const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../server');

let server;
let base;

before(async () => {
  server = createApp();
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});

after(async () => {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
});

test('GET /health returns ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('GET /api/menu lists the menu', async () => {
  const res = await fetch(`${base}/api/menu`);
  assert.strictEqual(res.status, 200);
  const menu = await res.json();
  assert.ok(menu.some((item) => item.id === 'masala-dosa'));
});

test('POST /api/orders returns the bill', async () => {
  const res = await fetch(`${base}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 'filter-coffee', qty: 5 }] }),
  });
  assert.strictEqual(res.status, 201);
  const bill = await res.json();
  assert.strictEqual(bill.total, 105);
  assert.ok(bill.orderId >= 1);
});

test('POST /api/orders rejects an unknown item', async () => {
  const res = await fetch(`${base}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 'pizza', qty: 1 }] }),
  });
  assert.strictEqual(res.status, 400);
});

test('GET / serves the web page', async () => {
  const res = await fetch(`${base}/`);
  assert.strictEqual(res.status, 200);
  assert.match(await res.text(), /CanteenQ/);
});

test('GET /canteenq.js serves the browser bundle', async () => {
  const res = await fetch(`${base}/canteenq.js`);
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /javascript/);
  assert.match(await res.text(), /window\.CanteenQ/);
});

test('unknown routes return 404', async () => {
  const res = await fetch(`${base}/nope`);
  assert.strictEqual(res.status, 404);
});
