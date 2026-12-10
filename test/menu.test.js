const test = require('node:test');
const assert = require('node:assert');
const { getMenu, findItem } = require('../src/menu');

test('menu has items with an id, name and positive price', () => {
  const menu = getMenu();
  assert.ok(menu.length > 0);
  for (const item of menu) {
    assert.ok(item.id);
    assert.ok(item.name);
    assert.ok(item.price > 0);
  }
});

test('item ids are unique', () => {
  const ids = getMenu().map((item) => item.id);
  assert.strictEqual(new Set(ids).size, ids.length);
});

test('findItem returns the item or undefined', () => {
  assert.strictEqual(findItem('idli').price, 30);
  assert.strictEqual(findItem('pizza'), undefined);
});
