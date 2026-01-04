import React from 'react';
import { SectionHeading } from './ui/SectionHeading';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark text-brand-light relative overflow-hidden">
      {/* Decorative large text - Hidden on small mobile to prevent overflow issues */}
      <div className="absolute top-0 right-0 text-[10rem] md:text-[15rem] font-serif text-brand-gold/5 leading-none select-none pointer-events-none -mr-10 md:-mr-20 -mt-10">
        About
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="relative order-2 md:order-1">
             {/* Image Frame */}
            <div className="border border-brand-gold p-4 relative">
               {/* Same model as Hero section for consistency */}
               <img 
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2669&auto=format&fit=crop" 
                alt="Linda Working" 
                className="w-full h-[500px] object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-gold/20 -z-10 rounded-full blur-xl"></div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <SectionHeading title="About Me" subtitle="Who I Am" align="left" light />
            
            <p className="font-serif text-2xl mb-6 text-brand-accent italic">
              "I help entrepreneurs reclaim their time and sanity."
            </p>
            
            <p className="text-brand-light/80 leading-relaxed mb-6 font-sans font-light">
              Hello! I'm Linda, a dedicated Virtual Assistant with a passion for organization and efficiency. 
              My mission is simple: to handle the administrative burdens that slow you down, allowing you to focus on the big picture—growing your business.
            </p>

            <p className="text-brand-light/80 leading-relaxed mb-8 font-sans font-light">
              With over 5 years of experience supporting C-level executives and small business owners, 
              I bring a blend of professional rigor and intuitive support to every project.
            </p>

            <div className="flex items-center gap-4 border-t border-brand-gold/30 pt-6">
              <span className="font-serif text-brand-gold">Connect with me</span>
              <div className="h-px flex-1 bg-brand-gold/30"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;