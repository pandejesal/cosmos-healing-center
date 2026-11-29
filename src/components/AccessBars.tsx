import { Check } from 'lucide-react';
import { Reveal } from './Reveal';
import { buildTopicEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const BENEFITS = ['Calm and relaxation', 'Mental clarity', 'Restful sleep'];

const ENQUIRY_URL = buildWhatsAppUrl(buildTopicEnquiry('Access Bars'));

export function AccessBars() {
  return (
    <section
      className="section accessBars"
      id="access-bars"
      aria-labelledby="access-bars-title"
    >
      <div className="container accessBarsGrid">
        <Reveal className="accessBarsImage">
          <img
            src="./images/access-bars.webp"
            alt="A calm treatment setting for an Access Bars session"
            width="480"
            height="480"
            loading="lazy"
          />
        </Reveal>

        <div className="accessBarsCopy">
          <Reveal>
            <p className="eyebrow">Access Bars</p>
            <h2 className="sectionTitle" id="access-bars-title">
              Access Bars sessions
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="bodyText">
              I’m an Access Consciousness Bars Practitioner. Book a quiet
              session to ease daily stress, calm busy thoughts and unwind.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <ul className="benefitList">
              {BENEFITS.map((benefit) => (
                <li key={benefit}>
                  <Check size={18} aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={220}>
            <a
              className="btn btn--primary"
              href={ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about Access Bars
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
