import type { Product } from '../data/products';

export type IntentionId = 'love' | 'calm' | 'clarity' | 'protection' | 'prosperity';

export interface IntentionOption {
  id: IntentionId;
  label: string;
  productId: string;
}

export const INTENTIONS: IntentionOption[] = [
  { id: 'love', label: 'Love & connection', productId: 'love-intention' },
  { id: 'calm', label: 'Calm & ease', productId: 'pastel-calm' },
  { id: 'clarity', label: 'Clarity & focus', productId: 'clarity' },
  { id: 'protection', label: 'Protection & grounding', productId: 'hamsa-charm' },
  { id: 'prosperity', label: 'Prosperity & new beginnings', productId: 'new-beginnings' },
];

/** Pure lookup from an intention choice to its suggested catalogue piece. */
export function recommendProduct(
  intention: IntentionId,
  products: readonly Product[],
): Product | undefined {
  const option = INTENTIONS.find((item) => item.id === intention);
  if (!option) {
    return undefined;
  }
  return products.find((product) => product.id === option.productId);
}
