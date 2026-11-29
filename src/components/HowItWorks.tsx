import { Reveal } from './Reveal';

const STEPS = [
  {
    title: 'Pick what you need',
    description: 'Choose a bracelet, a healing session or a workshop.',
  },
  {
    title: 'Browse or ask me',
    description: 'Look through the bracelets or message me if you want help choosing.',
  },
  {
    title: 'Confirm on WhatsApp',
    description: 'Check sizing, price, timings and delivery directly with me.',
  },
];

export function HowItWorks() {
  return (
    <section className="section steps" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <Reveal className="sectionIntro">
          <h2 className="sectionTitle" id="steps-title">
            How it works
          </h2>
        </Reveal>
        <ol className="stepsList">
          {STEPS.map((step, index) => (
            <li className="stepItem" key={step.title}>
              <Reveal delay={index * 80}>
                <span className="stepNumber" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
