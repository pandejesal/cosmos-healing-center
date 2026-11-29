import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { Reveal } from './Reveal';
import { buildFormEnquiry, buildWhatsAppUrl } from '../lib/whatsapp';

const INTERESTS = [
  'Bracelet enquiry',
  'Healing session',
  'Workshop',
  'General question',
];

type FormValues = { name: string; interest: string; message: string };

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    interest: '',
    message: '',
  });
  const [error, setError] = useState('');

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (error) {
      setError('');
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = values.name.trim();
    const interest = values.interest;
    const message = values.message.trim();

    if (!name || !interest || !message) {
      setError('Please add your name, choose an interest and write a short message.');
      return;
    }

    setError('');
    const url = buildWhatsAppUrl(buildFormEnquiry({ name, interest, message }));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section section--plum contact" id="contact" aria-labelledby="contact-title">
      <div className="container contactGrid">
        <div className="contactCopy">
          <Reveal>
            <p className="eyebrow eyebrow--light">Contact</p>
            <h2 className="sectionTitle" id="contact-title">
              Message me on WhatsApp
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="bodyText">
              Ask about a bracelet, a healing session, a workshop, sizing or
              delivery. I reply directly on WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <a
              className="contactDirect"
              href={buildWhatsAppUrl("Hello Swati, I'd like to message you directly.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Message +91 94277 12739 on WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form className="contactForm" onSubmit={onSubmit} noValidate>
            <div className="formField">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={update}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'contact-error' : undefined}
              />
            </div>

            <div className="formField">
              <label htmlFor="contact-interest">Interest</label>
              <select
                id="contact-interest"
                name="interest"
                value={values.interest}
                onChange={update}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'contact-error' : undefined}
              >
                <option value="">Choose an option</option>
                {INTERESTS.map((interest) => (
                  <option key={interest} value={interest}>
                    {interest}
                  </option>
                ))}
              </select>
            </div>

            <div className="formField">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={update}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'contact-error' : undefined}
              />
            </div>

            {error && (
              <p className="formError" id="contact-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn--primary btn--light">
              Continue on WhatsApp
            </button>
            <p className="formNote">
              This opens WhatsApp with your message ready to send. Nothing is
              submitted to a server.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
