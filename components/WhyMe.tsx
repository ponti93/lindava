import React from 'react';
import { WHY_CHOOSE_ME } from '../constants';

const WhyMe: React.FC = () => {
  return (
    <section id="why-me" className="py-24 bg-brand-light relative overflow-hidden">
      {/* Decorative Circle */}
      <div className="absolute -left-20 top-1/2 transform -translate-y-1/2 w-64 h-64 border-2 border-brand-gold/20 rounded-full"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-stretch">
          
          <div className="w-full md:w-1/3 flex flex-col justify-center">
            <span className="text-brand-gold text-xs uppercase tracking-[0.2em] mb-4">The Advantage</span>
            <h2 className="font-serif text-5xl text-brand-dark mb-6">Why Choose <br /> Me?</h2>
            <p className="font-sans text-brand-brown/80 mb-8">
              I don't just complete tasks; I provide peace of mind. My approach is rooted in reliability, precision, and proactive support.
            </p>
            <div className="h-0.5 w-24 bg-brand-gold"></div>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_ME.map((item, idx) => (
              <div key={idx} className="bg-white p-8 border-l-2 border-brand-gold shadow-sm hover:shadow-md transition-shadow">
                <item.icon className="text-brand-gold mb-4" size={28} />
                <h4 className="font-serif text-xl text-brand-dark mb-2">{item.title}</h4>
                <p className="font-sans text-sm text-brand-brown/70">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyMe;