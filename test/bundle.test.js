const test = require('node:test');
const assert = require('node:assert');
const vm = require('node:vm');
const { browserScript } = require('../src/bundle');

// Runs the bundle the way a browser would: a plain script with a window.
function loadInBrowser() {
  const window = {};
  vm.runInNewContext(browserScript(), { window });
  return window.CanteenQ;
}

test('browser bundle exposes the menu', () => {
  const { getMenu } = loadInBrowser();
  assert.ok(getMenu().length > 0);
  assert.strictEqual(getMenu().find((item) => item.id === 'idli').price, 30);
});

test('browser bundle calculates the same bill as the server code', () => {
  const { calculateTotal } = loadInBrowser();
  assert.deepStrictEqual(
    { ...calculateTotal([{ id: 'filter-coffee', qty: 5 }]) },
    { subtotal: 100, gst: 5, total: 105 },
  );
  assert.throws(() => calculateTotal([{ id: 'pizza', qty: 1 }]), /Unknown item/);
});
