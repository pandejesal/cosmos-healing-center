import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Services } from './components/Services';
import { AccessBars } from './components/AccessBars';
import { Collection } from './components/Collection';
import { Zodiac } from './components/Zodiac';
import { IntentionFinder } from './components/IntentionFinder';
import { HowItWorks } from './components/HowItWorks';
import { Faq } from './components/Faq';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <AccessBars />
        <Collection />
        <Zodiac />
        <IntentionFinder />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
