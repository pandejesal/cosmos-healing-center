import { Reveal } from './Reveal';
import { buildTopicEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const ENQUIRY_URL = buildWhatsAppUrl(
  buildTopicEnquiry('the zodiac bracelet collection'),
);

export function Zodiac() {
  return (
    <section className="section section--surface zodiac" id="zodiac" aria-labelledby="zodiac-title">
      <div className="container zodiacGrid">
        <Reveal className="zodiacMedia">
          <img
            src="./images/bracelet-zodiac.webp"
            alt="Collection of zodiac crystal bead bracelets"
            width="815"
            height="1087"
            loading="lazy"
          />
        </Reveal>

        <div className="zodiacCopy">
          <Reveal>
            <h2 className="sectionTitle" id="zodiac-title">
              Zodiac bracelets
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="bodyText">
              I also have crystal bead bracelets by zodiac sign. Message me your
              sign and I’ll share what’s available.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <a
              className="btn btn--primary"
              href={ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about zodiac bracelets
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
