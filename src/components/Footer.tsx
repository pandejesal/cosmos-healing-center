import { buildGeneralEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerInner">
        <div className="footerBrand">
          <p className="footerName">Cosmos Healing Center</p>
          <p>Swati Dabhi · Reiki Grandmaster &amp; Healer</p>
        </div>
        <div className="footerContact">
          <a href="tel:+919427712739">+91 94277 12739</a>
          <a
            href={buildWhatsAppUrl(buildGeneralEnquiry())}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>
      <div className="container">
        <p className="disclaimer">
          Energy healing and crystal practices are spiritual and wellness
          practices, not a substitute for medical advice or treatment.
        </p>
      </div>
    </footer>
  );
}
