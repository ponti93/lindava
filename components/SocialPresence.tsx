import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { SOCIAL_LINKS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const SocialPresence: React.FC = () => {
  return (
    <section id="socials" className="py-24 bg-brand-accent/20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Online Presence" subtitle="Find Me Online" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {SOCIAL_LINKS.map((link, idx) => (
            <a 
              key={idx} 
              href={link.url}
              className="group flex flex-col items-center justify-center p-8 bg-white border border-transparent hover:border-brand-gold transition-all duration-300 relative shadow-sm hover:shadow-xl"
            >
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={16} className="text-brand-gold" />
              </div>
              
              <div className="mb-4 text-brand-dark group-hover:text-brand-gold transition-colors">
                <link.icon size={32} />
              </div>
              
              <span className="font-serif text-lg text-brand-dark">{link.name}</span>
              <span className="text-xs text-brand-brown/50 mt-2 uppercase tracking-wide group-hover:text-brand-gold">Connect</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialPresence;