import type { Filter, Product } from '../data/products';

/**
 * Pure catalogue filter. `all` returns a shallow copy so callers cannot
 * accidentally mutate the source collection.
 */
export function filterProducts(products: readonly Product[], filter: Filter): Product[] {
  if (filter === 'all') {
    return [...products];
  }
  return products.filter((product) => product.categories.includes(filter));
}

export const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'love', label: 'Love & connection' },
  { id: 'calm', label: 'Calm' },
  { id: 'clarity', label: 'Clarity' },
  { id: 'protection', label: 'Protection' },
  { id: 'prosperity', label: 'Prosperity' },
];
