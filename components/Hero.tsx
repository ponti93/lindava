import React from 'react';
import { ArrowRight, Instagram, Linkedin, Twitter, Briefcase } from 'lucide-react';
import { Button } from './ui/Button';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col md:flex-row bg-brand-light overflow-hidden">
      
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-brand-accent/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-brand-gold/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Left Content */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center px-8 md:px-20 py-24 md:py-0 order-2 md:order-1">
        <span className="font-sans text-brand-gold tracking-[0.2em] uppercase text-sm mb-4 block">
          Professional Services
        </span>
        <h1 className="font-serif text-6xl md:text-8xl text-brand-dark leading-tight mb-4">
          Linda <br />
          <span className="italic text-brand-brown text-5xl md:text-7xl">Assistant</span>
        </h1>
        <p className="font-sans text-brand-brown/80 text-lg md:text-xl max-w-md mb-8 leading-relaxed">
          Elevating your business through expert administrative and online support. Efficiency meets elegance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Button onClick={() => document.getElementById('contact')?.scrollIntoView()}>
            Hire Me
          </Button>
          <Button variant="outline" onClick={() => document.getElementById('socials')?.scrollIntoView()}>
            View Socials
          </Button>
        </div>

        <div className="flex gap-6 items-center">
          <span className="text-xs uppercase tracking-widest text-brand-brown/60 hidden sm:block">Connect</span>
          <div className="h-px w-12 bg-brand-brown/20 hidden sm:block"></div>
          <a href="#" className="text-brand-dark hover:text-brand-gold transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-brand-dark hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-brand-dark hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-brand-dark hover:text-brand-gold transition-colors"><Briefcase size={20} /></a>
        </div>
      </div>

      {/* Right Image / Collage */}
      <div className="relative w-full md:w-1/2 h-[50vh] md:h-screen order-1 md:order-2">
        <div className="absolute inset-0 bg-brand-dark/20 z-10 mix-blend-overlay"></div>
        {/* Main Hero Image - Black Female Professional in Suit */}
        <img 
          src="https://img.freepik.com/free-photo/african-american-business-woman_1303-10877.jpg" 
          alt="Linda Portrait" 
          className="w-full h-full object-cover object-top"
        />
        
        {/* Overlay Card */}
        <div className="absolute bottom-10 left-10 md:left-[-50px] z-20 bg-brand-light/90 backdrop-blur-md p-6 border-l-4 border-brand-gold shadow-2xl max-w-xs hidden md:block">
          <p className="font-serif text-brand-dark italic text-xl mb-2">"Take the opportunity"</p>
          <p className="font-sans text-brand-brown text-xs uppercase tracking-wide">
            Transforming chaos into clarity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;