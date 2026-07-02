import { useScrollReveal } from '../hooks/useScrollReveal';
import Hero from '../components/Hero';
import AboutCatalyst from '../components/AboutCatalyst';
import Sectors from '../components/Sectors';
import OurFoundations from '../components/OurFoundations';
import KeyNumbers from '../components/KeyNumbers';
import Certifications from '../components/Certifications';
import Footer from '../components/Footer';

export default function HomePage() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <AboutCatalyst />
      <Sectors />
      <OurFoundations />
      <KeyNumbers />
      <Certifications />
      <Footer />
    </>
  );
}
