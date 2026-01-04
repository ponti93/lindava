import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-brand-light relative scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="My Services" subtitle="What I Offer" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-white p-10 border border-brand-accent hover:border-brand-gold transition-all duration-300 hover:shadow-2xl overflow-hidden"
            >
              {/* Background Decoration on Hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-bl-full transform translate-x-full translate-y-[-100%] group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>

              <div className="mb-6 text-brand-gold group-hover:text-brand-dark transition-colors duration-300">
                <service.icon size={40} strokeWidth={1.5} />
              </div>
              
              <h3 className="text-2xl font-serif text-brand-dark mb-4 group-hover:translate-x-2 transition-transform duration-300">
                {service.title}
              </h3>
              
              <p className="font-sans text-brand-brown/70 leading-relaxed text-sm">
                {service.description}
              </p>

              <div className="w-12 h-0.5 bg-brand-gold mt-8 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;