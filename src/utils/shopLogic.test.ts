import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, SERVICES } from '../data/barbershop';
import {
  addToCart,
  calculateCartSummary,
  filterCatalog,
  formatBRL,
  hasValidationErrors,
  removeFromCart,
  updateCartQuantity,
  validateContactForm,
} from './shopLogic';

test('cart add, quantity increment/decrement, remove, and subtotal math', () => {
  let cart = addToCart([], 'prd-pomada-matte');
  assert.deepEqual(cart, [{ productId: 'prd-pomada-matte', quantity: 1 }]);

  cart = addToCart(cart, 'prd-pomada-matte');
  assert.deepEqual(cart, [{ productId: 'prd-pomada-matte', quantity: 2 }]);

  cart = addToCart(cart, 'prd-oleo-barba');
  const summary = calculateCartSummary(cart, PRODUCTS);
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.subtotal, 68 * 2 + 74);

  cart = updateCartQuantity(cart, 'prd-pomada-matte', -1);
  assert.equal(calculateCartSummary(cart, PRODUCTS).totalItems, 2);

  cart = updateCartQuantity(cart, 'prd-pomada-matte', -1);
  assert.equal(cart.length, 1);

  cart = removeFromCart(cart, 'prd-oleo-barba');
  assert.equal(cart.length, 0);
  assert.equal(calculateCartSummary(cart, PRODUCTS).subtotal, 0);
});

test('contact form validation checks name, email format, and message length', () => {
  const invalid = validateContactForm({
    name: 'J',
    email: 'invalid-email',
    message: 'Oi',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Carlos Silva',
    email: 'carlos@example.com',
    message: 'Gostaria de informações sobre pacotes mensais.',
  });
  assert.equal(hasValidationErrors(valid), false);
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
