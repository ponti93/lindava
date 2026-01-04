import React from 'react';
import { Instagram, Linkedin, Twitter, Briefcase } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark pt-20 pb-10 border-t border-brand-gold/10 text-center">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-4xl text-brand-accent mb-8">Linda</h2>
        
        <div className="flex justify-center gap-8 mb-10">
          <a href="#" className="text-brand-gold/60 hover:text-brand-gold transition-colors"><Linkedin size={24} /></a>
          <a href="#" className="text-brand-gold/60 hover:text-brand-gold transition-colors"><Instagram size={24} /></a>
          <a href="#" className="text-brand-gold/60 hover:text-brand-gold transition-colors"><Twitter size={24} /></a>
          <a href="#" className="text-brand-gold/60 hover:text-brand-gold transition-colors"><Briefcase size={24} /></a>
        </div>
        
        <p className="text-brand-light/40 font-sans text-sm tracking-wide">
          © {new Date().getFullYear()} Linda Virtual Assistant. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;