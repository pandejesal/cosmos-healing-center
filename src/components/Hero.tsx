import { useEffect, useRef } from 'react';
import { Reveal } from './Reveal';
import { buildServiceEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const SESSION_URL = buildWhatsAppUrl(
  buildServiceEnquiry('a Reiki or crystal healing session'),
);

function motionAllowed() {
  return (
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    window.matchMedia('(pointer: fine)').matches
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !motionAllowed()) {
      return;
    }

    let frame: number | null = null;
    const point = { x: 0, y: 0 };

    const onPointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      point.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      point.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (frame !== null) {
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = null;
        portraitRef.current?.style.setProperty(
          '--parallax-x',
          `${(-point.x * 12).toFixed(2)}px`,
        );
        portraitRef.current?.style.setProperty(
          '--parallax-y',
          `${(-point.y * 12).toFixed(2)}px`,
        );
      });
    };

    const onPointerLeave = () => {
      portraitRef.current?.style.setProperty('--parallax-x', '0px');
      portraitRef.current?.style.setProperty('--parallax-y', '0px');
    };

    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);
    return () => {
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta || !motionAllowed()) {
      return;
    }

    let frame: number | null = null;
    const point = { x: 0, y: 0 };

    const onPointerMove = (event: PointerEvent) => {
      const rect = cta.getBoundingClientRect();
      point.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      point.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      if (frame !== null) {
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = null;
        cta.style.setProperty('--magnetic-x', `${(point.x * 5).toFixed(2)}px`);
        cta.style.setProperty('--magnetic-y', `${(point.y * 3).toFixed(2)}px`);
      });
    };

    const onPointerLeave = () => {
      cta.style.setProperty('--magnetic-x', '0px');
      cta.style.setProperty('--magnetic-y', '0px');
    };

    cta.addEventListener('pointermove', onPointerMove);
    cta.addEventListener('pointerleave', onPointerLeave);
    return () => {
      cta.removeEventListener('pointermove', onPointerMove);
      cta.removeEventListener('pointerleave', onPointerLeave);
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="heroAmbient" aria-hidden="true">
        <span className="heroOrbit heroOrbit--outer" />
        <span className="heroOrbit heroOrbit--inner" />
        <span className="heroParticle" />
      </div>

      <div className="container heroGrid">
        <div className="heroCopy">
          <p className="eyebrow heroEyebrow">Cosmos Healing Center</p>
          <h1 className="heroTitle" id="hero-title">
            <span className="heroTitleMask">
              <span className="heroTitleLine">Healing sessions.</span>
            </span>{' '}
            <span className="heroTitleMask">
              <span className="heroTitleLine heroTitleLine--late">
                Crystal bracelets.
              </span>
            </span>
          </h1>

          <Reveal delay={140}>
            <p className="heroBody">
              I’m Swati Dabhi, a Reiki Grandmaster and healer. I offer Reiki,
              Access Bars, crystal healing and crystal bracelets.
            </p>
          </Reveal>

          <Reveal delay={240} className="heroActions">
            <a ref={ctaRef} className="btn btn--primary" href="#collection">
              See the bracelets
            </a>
            <a
              className="btn btn--secondary"
              href={SESSION_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a session
            </a>
          </Reveal>

          <Reveal delay={340}>
            <p className="heroSupport">
              Browse the bracelets below, or message me on WhatsApp to ask about
              a session.
            </p>
          </Reveal>
        </div>

        <div className="heroVisual">
          <div className="heroArch" ref={portraitRef}>
            <img
              src="./images/swati-portrait.webp"
              alt="Swati Dabhi, Reiki Grandmaster and healer"
              width="380"
              height="675"
              loading="eager"
            />
          </div>
          <div className="heroCrystal" aria-hidden="true">
            <img
              src="./images/bracelet-love.webp"
              alt=""
              width="926"
              height="918"
              loading="eager"
            />
          </div>
          <svg
            className="heroSprig"
            viewBox="0 0 120 170"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 160C30 122 40 84 84 18"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M35 110C56 108 66 96 70 78M48 76C65 74 74 62 76 46M60 46C75 43 84 33 86 18"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M70 78C52 72 45 60 44 46M76 46C59 40 53 28 54 15"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
