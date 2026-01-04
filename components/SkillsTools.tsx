import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { SKILLS, TOOLS } from '../constants';

const SkillsTools: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-brand-dark text-brand-light relative scroll-mt-20">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Skills Column */}
          <div>
            <SectionHeading title="Expertise" subtitle="Skills" align="left" light />
            <div className="space-y-6">
              {SKILLS.map((skill, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-serif text-xl tracking-wide text-brand-accent">{skill}</span>
                    <span className="text-xs text-brand-gold/50">0{idx + 1}</span>
                  </div>
                  <div className="h-px w-full bg-brand-gold/20 relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full bg-brand-gold w-0 group-hover:w-full transition-all duration-1000 ease-out"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools Column */}
          <div className="bg-brand-brown/10 backdrop-blur-sm p-10 border border-brand-gold/20 rounded-sm">
            <h3 className="font-serif text-3xl mb-10 text-brand-gold text-center">Tech Stack</h3>
            <div className="grid grid-cols-3 md:grid-cols-3 gap-8 place-items-center">
              {TOOLS.map((tool, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  <div className="w-16 h-16 rounded-full bg-brand-light/10 flex items-center justify-center mb-4 group-hover:bg-brand-gold transition-colors duration-300">
                    <img src={tool.icon} alt={tool.name} className="w-8 h-8 opacity-80 group-hover:opacity-100" />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-brand-light/60 group-hover:text-brand-light transition-colors">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SkillsTools;