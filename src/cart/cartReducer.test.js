import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartReducer, getTotalPrice, getTotalQuantity, MAX_QUANTITY } from './cartReducer.js';

const mouse = { id: 4, name: 'mouse', price: 899 };
const usb = { id: 7, name: 'usb', price: 599 };
const add = (items, product, quantity) => cartReducer(items, { type: 'add', product, quantity });

test('adds several units at once and merges repeat adds', () => {
  const items = add(add([], mouse, 3), mouse, 5);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 8);
});

test('totals quantity and price across products', () => {
  const items = add(add([], mouse, 2), usb, 3);
  assert.equal(getTotalQuantity(items), 5);
  assert.equal(getTotalPrice(items), 899 * 2 + 599 * 3);
});

test('keeps quantity between 1 and the maximum', () => {
  let items = add([], mouse, 500);
  assert.equal(items[0].quantity, MAX_QUANTITY);
  items = cartReducer(items, { type: 'setQuantity', id: 4, quantity: 0 });
  assert.equal(items[0].quantity, 1);
});

test('removes one product and clears the cart', () => {
  const items = add(add([], mouse, 1), usb, 1);
  assert.deepEqual(cartReducer(items, { type: 'remove', id: 4 }).map((item) => item.id), [7]);
  assert.deepEqual(cartReducer(items, { type: 'clear' }), []);
});
