import { Reveal } from './Reveal';

const CREDENTIALS = [
  'Reiki Grandmaster',
  'Access Consciousness Bars Practitioner',
  'Crystal Healing & Reiki Workshops',
];

export function About() {
  return (
    <section className="section section--surface" id="about" aria-labelledby="about-title">
      <div className="container aboutGrid">
        <Reveal className="aboutImageWrap">
          <div className="aboutImage">
            <img
              src="./images/swati-about.webp"
              alt="Swati Dabhi at Cosmos Healing Center"
              width="380"
              height="555"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="aboutCopy">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="sectionTitle" id="about-title">
              Hi, I’m Swati Dabhi.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="bodyText">
              I run Cosmos Healing Center. I’m a Reiki Grandmaster, healer and
              Access Consciousness Bars Practitioner. Alongside healing sessions
              and Reiki workshops, I also offer tarot readings and crystal
              bracelets.
            </p>
          </Reveal>
        </div>

        <Reveal delay={180} className="aboutCredentials">
          <h3>What I do</h3>
          <ul>
            {CREDENTIALS.map((credential) => (
              <li key={credential}>{credential}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
