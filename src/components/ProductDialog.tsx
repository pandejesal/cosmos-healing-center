import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../data/products';
import { FILTERS } from '../lib/products';
import { buildProductEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ProductDialogProps {
  product: Product;
  onClose: () => void;
}

export function ProductDialog({ product, onClose }: ProductDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }

      const focusables = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
      );
      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const outside = !dialogRef.current?.contains(active);

      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  const categories = product.categories
    .map((category) => FILTERS.find((filter) => filter.id === category)?.label)
    .filter((label): label is string => Boolean(label));

  return (
    <div
      className="dialogBackdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="productDialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        aria-describedby="product-dialog-description"
        ref={dialogRef}
      >
        <button
          type="button"
          className="dialogClose"
          aria-label="Close quick view"
          ref={closeButtonRef}
          onClick={onClose}
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div className="dialogMedia">
          <img
            src={product.image}
            alt={product.name}
            width="1000"
            height="1000"
          />
        </div>

        <div className="dialogContent">
          <p className="eyebrow">Bracelet detail</p>
          <h2 id="product-dialog-title">{product.name}</h2>
          <p className="bodyText" id="product-dialog-description">
            {product.description}
          </p>
          <ul className="dialogTags" aria-label="Intentions">
            {categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
          <p className="dialogNote">
            Message me on WhatsApp to check sizing, pricing and current availability.
          </p>
          <a
            className="btn btn--primary"
            href={buildWhatsAppUrl(buildProductEnquiry(product.name))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
