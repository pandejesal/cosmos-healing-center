import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Reveal } from './Reveal';

const QUESTIONS = [
  {
    question: 'How do I choose a bracelet?',
    answer:
      'Pick the one you’re drawn to, or start with what you need right now: love, calm, clarity, protection or prosperity. You can also message me and I’ll help you choose.',
  },
  {
    question: 'How can I book a healing session?',
    answer:
      'Send me a WhatsApp message with the session or workshop you want, and we’ll agree on a convenient time.',
  },
  {
    question: 'Are the bracelets made to order?',
    answer:
      'Stock and sizes vary from piece to piece. Message me on WhatsApp and I’ll tell you what’s ready and confirm your size.',
  },
  {
    question: 'Do you deliver?',
    answer:
      'Message me with your location and I’ll let you know the delivery options.',
  },
  {
    question: 'Are crystal practices a substitute for medical care?',
    answer:
      'No. Energy healing and crystal practices are spiritual and wellness practices, not a substitute for medical advice or treatment.',
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section section--surface" id="faq" aria-labelledby="faq-title">
      <div className="container faqGrid">
        <Reveal className="faqIntro">
          <p className="eyebrow">FAQ</p>
          <h2 className="sectionTitle" id="faq-title">
            Common questions
          </h2>
          <p className="bodyText">
            If your question isn’t here, just message me on WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={80} className="faqList">
          {QUESTIONS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div className="faqItem" key={item.question}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    className="faqQuestion"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus size={20} aria-hidden="true" />
                    ) : (
                      <Plus size={20} aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div
                  className={`faqAnswer${isOpen ? ' is-open' : ''}`}
                  id={answerId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
