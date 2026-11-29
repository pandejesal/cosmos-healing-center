import { Reveal } from './Reveal';
import { buildServiceEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const SERVICES = [
  {
    title: 'Reiki & Crystal Healing',
    description:
      'Crystal Healing Reiki (24 points, ₹556), Karuna Reiki and Crystal Reiki Therapy.',
  },
  {
    title: 'Access Bars',
    description:
      'Access Bars sessions with me as an Access Consciousness Bars Practitioner.',
  },
  {
    title: 'Angel Therapies',
    description: 'Angel Reiki, Angel Healing and Angel Therapy.',
  },
  {
    title: 'Energy & Intuition',
    description: 'Lamafera Healing, Pendulum Healing and Tarot Reading.',
  },
  {
    title: 'Money Reiki',
    description: 'Reiki sessions focused on money and prosperity.',
  },
  {
    title: 'Reiki Level 2 Workshop',
    description: 'Reiki 2nd degree workshop. Message me for upcoming dates and details.',
  },
  {
    title: 'Symbol Workshop',
    description: 'Learn and practise symbols in a workshop.',
  },
];

export function Services() {
  return (
    <section className="section" id="healing" aria-labelledby="healing-title">
      <div className="container">
        <Reveal className="sectionIntro">
          <p className="eyebrow">Healing services</p>
          <h2 className="sectionTitle" id="healing-title">
            Sessions &amp; workshops
          </h2>
        </Reveal>

        <div className="serviceList">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={Math.min(index, 4) * 60}>
              <div className="serviceRow">
                <h3>{service.title}</h3>
                <div className="serviceDetail">
                  <p>{service.description}</p>
                  <a
                    className="textLink serviceLink"
                    href={buildWhatsAppUrl(buildServiceEnquiry(service.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${service.title}`}
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
