import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { INTENTIONS, type IntentionId } from '../lib/recommendations';
import { buildProductEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';
import { Reveal } from './Reveal';

export function IntentionFinder() {
  const [selected, setSelected] = useState<IntentionId | null>(null);
  const recommendation = selected
    ? INTENTIONS.find((option) => option.id === selected)
    : undefined;
  const product = recommendation
    ? PRODUCTS.find((item) => item.id === recommendation.productId)
    : undefined;

  return (
    <section
      className="section finder"
      id="intention-finder"
      aria-labelledby="finder-title"
    >
      <div className="container finderGrid">
        <div className="finderCopy">
          <Reveal>
            <h2 className="sectionTitle" id="finder-title">
              Not sure which bracelet to pick?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <fieldset className="finderFieldset">
              <legend className="finderPrompt">
                What are you looking for right now?
              </legend>
              <div className="finderOptions">
                {INTENTIONS.map((option) => (
                  <div className="finderOption" key={option.id}>
                    <input
                      type="radio"
                      name="intention"
                      id={`intention-${option.id}`}
                      value={option.id}
                      checked={selected === option.id}
                      onChange={() => setSelected(option.id)}
                    />
                    <label htmlFor={`intention-${option.id}`}>
                      <Check size={16} aria-hidden="true" />
                      {option.label}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>
          </Reveal>
        </div>

        <Reveal delay={140} className="finderResult" aria-live="polite" aria-atomic="true">
          {product ? (
            <>
              <p className="eyebrow">Suggested bracelet</p>
              <h3>Start with this one.</h3>
              <div className="finderRecommendation">
                <img
                  src={product.image}
                  alt={product.name}
                  width="926"
                  height="918"
                  loading="lazy"
                />
                <div>
                  <p className="finderProductName">{product.name}</p>
                  <p>{product.description}</p>
                </div>
              </div>
              <a
                className="btn btn--primary"
                href={buildWhatsAppUrl(buildProductEnquiry(product.name))}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            </>
          ) : (
            <p className="finderPlaceholder">
              Pick what you’re looking for and I’ll suggest a bracelet.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
