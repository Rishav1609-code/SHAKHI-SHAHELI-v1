import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, INITIAL_SAMPLE_BAG } from '../data/catalog';
import {
  computeCartSummary,
  filterAndSortProducts,
  formatINR,
  getUnitPrice,
  updateCartItemQuantity,
  upsertCartItem,
} from './storeLogic';

test('formatINR formats Indian currency with grouping', () => {
  assert.equal(formatINR(78500), '₹78,500');
  assert.equal(formatINR(124000), '₹1,24,000');
});

test('getUnitPrice includes variant price delta when present', () => {
  const banarasi = PRODUCTS.find((p) => p.id === 'prod-kashi-banarasi')!;
  assert.equal(getUnitPrice(banarasi, 'var-sindoor'), 78500);
  assert.equal(getUnitPrice(banarasi, 'var-antique'), 83000);
});

test('computeCartSummary calculates sample luxury bag subtotal and free shipping', () => {
  const summary = computeCartSummary(INITIAL_SAMPLE_BAG, PRODUCTS);
  assert.equal(summary.itemCount, 2);
  assert.equal(summary.subtotal, 78500 + 42000);
  assert.equal(summary.shipping, 0);
  assert.equal(summary.total, 120500);
});

test('computeCartSummary applies standard shipping under free threshold', () => {
  const summary = computeCartSummary(
    [{ productId: 'prod-dhokra-vessel', variantId: 'var-patina', variantLabel: 'Aged Antique Brass', quantity: 1 }],
    PRODUCTS
  );
  assert.equal(summary.subtotal, 18500);
  assert.equal(summary.shipping, 1200);
  assert.equal(summary.total, 19700);
  assert.equal(summary.remainingForFreeShipping, 6500);
});

test('upsertCartItem merges matching variant and updateCartItemQuantity removes at zero', () => {
  const added = upsertCartItem([], {
    productId: 'prod-kashi-banarasi',
    variantId: 'var-sindoor',
    variantLabel: 'Sindoor Crimson',
  });
  const merged = upsertCartItem(added, {
    productId: 'prod-kashi-banarasi',
    variantId: 'var-sindoor',
    variantLabel: 'Sindoor Crimson',
    quantity: 2,
  });
  assert.equal(merged.length, 1);
  assert.equal(merged[0].quantity, 3);

  const reduced = updateCartItemQuantity(merged, 'prod-kashi-banarasi', 'var-sindoor', -3);
  assert.equal(reduced.length, 0);
});

test('filterAndSortProducts filters by category, craft, query and sorts by price', () => {
  const sarees = filterAndSortProducts(PRODUCTS, { category: 'sarees' });
  assert.equal(sarees.length, 2);
  assert.ok(sarees.every((p) => p.category === 'sarees'));

  const kadhuaQuery = filterAndSortProducts(PRODUCTS, { query: 'Kadhua' });
  assert.equal(kadhuaQuery.length, 1);
  assert.equal(kadhuaQuery[0].id, 'prod-kashi-banarasi');

  const banarasiQuery = filterAndSortProducts(PRODUCTS, { query: 'Banarasi' });
  assert.ok(banarasiQuery.some((p) => p.id === 'prod-kashi-banarasi'));

  const ascending = filterAndSortProducts(PRODUCTS, { sort: 'price-asc' });
  assert.ok(ascending[0].price <= ascending[ascending.length - 1].price);

  const descending = filterAndSortProducts(PRODUCTS, { sort: 'price-desc' });
  assert.ok(descending[0].price >= descending[descending.length - 1].price);
});
