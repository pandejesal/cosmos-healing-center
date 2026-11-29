import { useCallback, useMemo, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { Check } from 'lucide-react';
import { PRODUCTS, type Filter, type Product } from '../data/products';
import { FILTERS, filterProducts } from '../lib/products';
import { Reveal } from './Reveal';
import { ProductDialog } from './ProductDialog';

export function Collection() {
  const [filter, setFilter] = useState<Filter>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const visibleProducts = useMemo(() => filterProducts(PRODUCTS, filter), [filter]);

  const openDialog = (product: Product, event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setActiveProduct(product);
  };

  const closeDialog = useCallback(() => {
    setActiveProduct(null);
    triggerRef.current?.focus();
  }, []);

  const selectFilter = (next: Filter) => {
    if (activeProduct) {
      setActiveProduct(null);
    }
    setFilter(next);
  };

  return (
    <section className="section collection" id="collection" aria-labelledby="collection-title">
      <div className="container">
        <Reveal className="sectionIntro sectionIntro--split">
          <div>
            <p className="eyebrow">Bracelet collection</p>
            <h2 className="sectionTitle" id="collection-title">
              Crystal bead bracelets
            </h2>
          </div>
          <p className="bodyText">
            Tap any bracelet to see it up close. Message me on WhatsApp to check
            sizing, pricing and what I have in stock.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="filterBar" role="group" aria-label="Filter bracelets by intention">
            {FILTERS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`filterButton${filter === option.id ? ' is-selected' : ''}`}
                aria-pressed={filter === option.id}
                onClick={() => selectFilter(option.id)}
              >
                <Check className="filterCheck" size={15} aria-hidden="true" />
                {option.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="productGrid" key={filter}>
          {visibleProducts.map((product, index) => (
            <Reveal
              key={product.id}
              delay={(index % 3) * 70}
              className="productItem"
              style={{ '--span': product.span } as CSSProperties}
            >
              <button
                type="button"
                className="productCard"
                aria-haspopup="dialog"
                aria-label={`Quick view: ${product.name}`}
                onClick={(event) => openDialog(product, event)}
              >
                <span className="productMedia" data-ratio={product.ratio}>
                  <img src={product.image} alt="" loading="lazy" />
                </span>
                <span className="productName">{product.name}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeProduct && (
        <ProductDialog product={activeProduct} onClose={closeDialog} />
      )}
    </section>
  );
}
