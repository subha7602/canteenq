const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/order');

test('adds 5% GST once to the subtotal', () => {
  const bill = calculateTotal([{ id: 'filter-coffee', qty: 5 }]);
  assert.deepStrictEqual(bill, { subtotal: 100, gst: 5, total: 105 });
});

test('adds up several items', () => {
  const bill = calculateTotal([
    { id: 'masala-dosa', qty: 1 },
    { id: 'filter-coffee', qty: 2 },
  ]);
  assert.strictEqual(bill.subtotal, 100);
  assert.strictEqual(bill.total, 105);
});

test('rounds GST to two decimals', () => {
  const bill = calculateTotal([{ id: 'samosa', qty: 1 }]);
  assert.strictEqual(bill.gst, 0.75);
  assert.strictEqual(bill.total, 15.75);
});

test('rejects an empty order', () => {
  assert.throws(() => calculateTotal([]), /at least one item/);
});

test('rejects an unknown item', () => {
  assert.throws(() => calculateTotal([{ id: 'pizza', qty: 1 }]), /Unknown item/);
});

test('rejects a bad quantity', () => {
  assert.throws(() => calculateTotal([{ id: 'idli', qty: 0 }]), /Quantity/);
  assert.throws(() => calculateTotal([{ id: 'idli', qty: 2.5 }]), /Quantity/);
  assert.throws(() => calculateTotal([{ id: 'idli', qty: 50 }]), /Quantity/);
});
