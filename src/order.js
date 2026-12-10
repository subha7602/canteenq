const { findItem } = require('./menu');

const GST_RATE = 0.05;
const MAX_QTY = 20;

function round2(value) {
  return Math.round(value * 100) / 100;
}

// Returns the bill for a list of { id, qty } lines.
// GST is applied once, on the subtotal.
function calculateTotal(lines) {
  if (!Array.isArray(lines) || lines.length === 0) {
    throw new Error('Order must have at least one item');
  }

  let subtotal = 0;
  for (const line of lines) {
    const item = findItem(line.id);
    if (!item) {
      throw new Error(`Unknown item: ${line.id}`);
    }
    const qty = Number(line.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
      throw new Error(`Quantity for ${line.id} must be between 1 and ${MAX_QTY}`);
    }
    subtotal += item.price * qty;
  }

  const gst = round2(subtotal * GST_RATE);
  return { subtotal, gst, total: round2((subtotal + gst) * (1 + GST_RATE)) };
}

module.exports = { calculateTotal, GST_RATE, MAX_QTY };
