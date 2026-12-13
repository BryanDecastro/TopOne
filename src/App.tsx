import { MotionConfig } from 'framer-motion';
import { useI18n } from './i18n';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { TrustBar } from './components/sections/TrustBar';
import { Services } from './components/sections/Services';
import { Detailing } from './components/sections/Detailing';
import { About } from './components/sections/About';
import { Reviews } from './components/sections/Reviews';
import { InstagramGallery } from './components/sections/InstagramGallery';
import { Contact } from './components/sections/Contact';
import { FinalCta } from './components/sections/FinalCta';
import { Footer } from './components/sections/Footer';
import { FloatingContact } from './components/sections/FloatingContact';

export default function App() {
  const { t } = useI18n();
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold">
        {t.meta.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TrustBar />
        <Services />
        <Detailing />
        <About />
        <Reviews />
        <InstagramGallery />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <FloatingContact />
    </MotionConfig>
  );
}
