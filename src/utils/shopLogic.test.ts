import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, SERVICES } from '../data/barbershop';
import {
  addToCart,
  calculateCartSummary,
  filterCatalog,
  formatBRL,
  removeFromCart,
  updateCartQuantity,
} from './shopLogic';

test('cart add, quantity increment/decrement, remove, and subtotal math', () => {
  let cart = addToCart([], 'prd-pomada-matte');
  assert.deepEqual(cart, [{ productId: 'prd-pomada-matte', quantity: 1 }]);

  cart = addToCart(cart, 'prd-pomada-matte');
  assert.deepEqual(cart, [{ productId: 'prd-pomada-matte', quantity: 2 }]);

  cart = addToCart(cart, 'prd-oleo-barba');
  const summary = calculateCartSummary(cart, PRODUCTS);
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.subtotal, 35 * 2 + 30);

  cart = updateCartQuantity(cart, 'prd-pomada-matte', -1);
  assert.equal(calculateCartSummary(cart, PRODUCTS).totalItems, 2);

  cart = updateCartQuantity(cart, 'prd-pomada-matte', -1);
  assert.equal(cart.length, 1);

  cart = removeFromCart(cart, 'prd-oleo-barba');
  assert.equal(cart.length, 0);
  assert.equal(calculateCartSummary(cart, PRODUCTS).subtotal, 0);
});

test('catalog filter handles categories and search queries accurately', () => {
  const barbaOnly = filterCatalog(SERVICES, PRODUCTS, '', 'barba');
  assert.ok(barbaOnly.services.length > 0);
  assert.ok(barbaOnly.services.every((s) => s.category === 'barba'));
  assert.equal(barbaOnly.products.length, 0);

  const produtosOnly = filterCatalog(SERVICES, PRODUCTS, '', 'produtos');
  assert.equal(produtosOnly.services.length, 0);
  assert.equal(produtosOnly.products.length, PRODUCTS.length);

  const searchBarba = filterCatalog(SERVICES, PRODUCTS, 'barba', 'todos');
  assert.ok(searchBarba.services.length > 0);
  assert.ok(searchBarba.products.length > 0);
});

test('currency formatting returns the expected Brazilian Real value', () => {
  assert.match(formatBRL(85), /R\$\s*85,00/);
});
