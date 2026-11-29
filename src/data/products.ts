export type Category = 'love' | 'calm' | 'clarity' | 'protection' | 'prosperity';

export type Filter = 'all' | Category;

export type ProductRatio = 'square' | 'wide' | 'tall' | 'portrait';

export interface Product {
  id: string;
  name: string;
  image: string;
  categories: Category[];
  description: string;
  /** Number of columns the item spans in the 12-column editorial grid. */
  span: 3 | 4 | 5;
  ratio: ProductRatio;
}

export const PRODUCTS: Product[] = [
  {
    id: 'love-intention',
    name: 'Love Bracelet',
    image: './images/bracelet-love.webp',
    categories: ['love'],
    description: 'Rose, green and clear crystal beads for love and harmony.',
    span: 5,
    ratio: 'square',
  },
  {
    id: 'pastel-calm',
    name: 'Pastel Calm Bracelet',
    image: './images/bracelet-calm.webp',
    categories: ['calm'],
    description: 'Pink, purple and green stones in a soft mix for calm.',
    span: 4,
    ratio: 'wide',
  },
  {
    id: 'relationship',
    name: 'Relationship Bracelet',
    image: './images/bracelet-relationship.webp',
    categories: ['love'],
    description: 'Green, pink and clear beads for relationships and harmony.',
    span: 3,
    ratio: 'wide',
  },
  {
    id: 'clarity',
    name: 'Clarity Bracelet',
    image: './images/bracelet-clarity.webp',
    categories: ['clarity'],
    description: 'Blue, purple and white beads for clear thinking.',
    span: 4,
    ratio: 'tall',
  },
  {
    id: 'buddha-charm',
    name: 'Buddha Charm Bracelet',
    image: './images/bracelet-buddha.webp',
    categories: ['calm', 'protection'],
    description: 'Mixed crystal beads finished with a silver Buddha charm.',
    span: 3,
    ratio: 'square',
  },
  {
    id: 'chakra-colour',
    name: 'Chakra Colour Bracelet',
    image: './images/bracelet-chakra.webp',
    categories: ['calm', 'clarity'],
    description: 'Crystal beads in the seven chakra colours.',
    span: 5,
    ratio: 'portrait',
  },
  {
    id: 'earth-vitality',
    name: 'Earth & Vitality Bracelet',
    image: './images/bracelet-earth.webp',
    categories: ['calm', 'protection'],
    description: 'Deep blue, black and peach-toned crystal beads.',
    span: 3,
    ratio: 'wide',
  },
  {
    id: 'new-beginnings',
    name: 'New Job Opportunity Bracelet',
    image: './images/bracelet-beginnings.webp',
    categories: ['prosperity'],
    description: 'Turquoise, purple and clear beads for new job opportunities and fresh starts.',
    span: 4,
    ratio: 'wide',
  },
  {
    id: 'hamsa-charm',
    name: 'Hamsa Charm Bracelet',
    image: './images/bracelet-hamsa.webp',
    categories: ['protection'],
    description: 'Warm-toned crystal beads with a silver hamsa charm.',
    span: 5,
    ratio: 'portrait',
  },
  {
    id: 'balance-intention',
    name: 'Balance Bracelet',
    image: './images/bracelet-balance.webp',
    categories: ['calm', 'clarity'],
    description: 'Red, green and golden beads for balance and grounding.',
    span: 4,
    ratio: 'square',
  },
  {
    id: 'health-wealth-relationship',
    name: 'Health, Wealth & Relationship Bracelet',
    image: './images/bracelet-health-wealth.webp',
    categories: ['love', 'prosperity'],
    description: 'Green, pink, purple, golden and dark beads for health, wealth and relationships.',
    span: 4,
    ratio: 'wide',
  },
  {
    id: 'pyrite-protection',
    name: 'Pyrite & Protection Bracelet',
    image: './images/bracelet-pyrite.webp',
    categories: ['protection', 'prosperity'],
    description: 'Metallic pyrite beads with dark and clear accent stones for protection and grounding.',
    span: 4,
    ratio: 'portrait',
  },
];
