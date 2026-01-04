import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import SkillsTools from './components/SkillsTools';
import SocialPresence from './components/SocialPresence';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full overflow-hidden bg-brand-light text-brand-dark font-sans selection:bg-brand-gold selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <SkillsTools />
      <SocialPresence />
      <WhyMe />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;