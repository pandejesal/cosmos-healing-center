import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { buildGeneralEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const NAV_LINKS = [
  { label: 'Bracelets', href: '#collection' },
  { label: 'Services', href: '#healing' },
  { label: 'About', href: '#about' },
  { label: 'Bracelet finder', href: '#intention-finder' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const ENQUIRY_URL = buildWhatsAppUrl(buildGeneralEnquiry());

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="top">
      <div className="container headerInner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span>Cosmos</span>
          <span>Healing Center</span>
        </a>

        <nav className="desktopNav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a
            className="btn btn--primary btn--small"
            href={ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message Swati
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="menuButton"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobileNavPanel" id="mobile-nav" ref={panelRef}>
          <nav aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              className="btn btn--primary"
              href={ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Message Swati
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
