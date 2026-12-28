import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { useCartStore } from './cartStore.js';

const mouse = { id: 4, name: 'mouse', price: 899 };
const cart = () => useCartStore.getState();

beforeEach(() => cart().clearCart());

test('reports how many units fit under the limit', () => {
  assert.equal(cart().addItem(mouse, 98), 98);
  assert.equal(cart().addItem(mouse, 5), 1);
  assert.equal(cart().addItem(mouse, 1), 0);
  assert.equal(cart().items[0].quantity, 99);
});

test('updates and removes items', () => {
  cart().addItem(mouse, 1);
  cart().setQuantity(4, 7);
  assert.equal(cart().items[0].quantity, 7);
  cart().removeItem(4);
  assert.deepEqual(cart().items, []);
});
