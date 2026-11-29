import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '../data/products';
import { INTENTIONS, recommendProduct } from './recommendations';

describe('recommendProduct', () => {
  it('maps every intention to the specified product', () => {
    const expected: Record<string, string> = {
      love: 'Love Bracelet',
      calm: 'Pastel Calm Bracelet',
      clarity: 'Clarity Bracelet',
      protection: 'Hamsa Charm Bracelet',
      prosperity: 'New Job Opportunity Bracelet',
    };

    for (const intention of INTENTIONS) {
      expect(recommendProduct(intention.id, PRODUCTS)?.name).toBe(
        expected[intention.id],
      );
    }
  });

  it('returns undefined for an unknown intention or a missing product', () => {
    expect(recommendProduct('unknown' as 'love', PRODUCTS)).toBeUndefined();
    expect(recommendProduct('love', [])).toBeUndefined();
  });

  it('does not mutate the catalogue', () => {
    const before = PRODUCTS.map((product) => product.id);
    recommendProduct('calm', PRODUCTS);
    expect(PRODUCTS.map((product) => product.id)).toEqual(before);
  });
});
