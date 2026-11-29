import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '../data/products';
import { FILTERS, filterProducts } from './products';

describe('filterProducts', () => {
  it('returns every product for the All filter without mutating the source', () => {
    const result = filterProducts(PRODUCTS, 'all');

    expect(result).toHaveLength(PRODUCTS.length);
    expect(result).not.toBe(PRODUCTS);
    result.pop();
    expect(PRODUCTS).toHaveLength(12);
  });

  it('returns only products tagged with the chosen category', () => {
    expect(filterProducts(PRODUCTS, 'love').map((p) => p.id)).toEqual([
      'love-intention',
      'relationship',
      'health-wealth-relationship',
    ]);
    expect(filterProducts(PRODUCTS, 'prosperity').map((p) => p.id)).toEqual([
      'new-beginnings',
      'health-wealth-relationship',
      'pyrite-protection',
    ]);
  });

  it('includes multi-category products in each of their categories', () => {
    expect(filterProducts(PRODUCTS, 'protection').map((p) => p.id)).toContain(
      'buddha-charm',
    );
    expect(filterProducts(PRODUCTS, 'calm').map((p) => p.id)).toContain(
      'buddha-charm',
    );
  });

  it('returns an empty list when no product carries the category', () => {
    const oneProduct = [PRODUCTS[0]];
    expect(filterProducts(oneProduct, 'prosperity')).toEqual([]);
  });

  it('exposes the filter labels from the content specification', () => {
    expect(FILTERS.map((filter) => filter.label)).toEqual([
      'All',
      'Love & connection',
      'Calm',
      'Clarity',
      'Protection',
      'Prosperity',
    ]);
  });
});
