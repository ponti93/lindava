import React from 'react';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';
import { Mail, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative text-brand-light">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Get In Touch" subtitle="Let's Work Together" light />

        <div className="max-w-4xl mx-auto bg-brand-brown/20 backdrop-blur-md border border-brand-gold/30 p-8 md:p-12 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Info */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-3xl mb-4 text-brand-accent">Ready to start?</h3>
                <p className="font-sans text-brand-light/70 mb-8 font-light">
                  Have a project in mind or need regular support? Fill out the form or contact me directly via email or WhatsApp.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-brand-dark">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase text-brand-gold/60 tracking-wider">Email</p>
                      <p className="font-serif text-lg">hello@linda-va.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-brand-dark">
                      <MessageCircle size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase text-brand-gold/60 tracking-wider">WhatsApp</p>
                      <p className="font-serif text-lg">+1 (555) 000-0000</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 md:mt-0">
                <p className="text-brand-gold/40 text-sm italic font-serif">"Efficiency is the key to success."</p>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-brand-gold mb-2">Name</label>
                <input type="text" className="w-full bg-transparent border-b border-brand-gold/30 py-2 focus:outline-none focus:border-brand-gold transition-colors text-brand-light placeholder-brand-light/20" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-brand-gold mb-2">Email</label>
                <input type="email" className="w-full bg-transparent border-b border-brand-gold/30 py-2 focus:outline-none focus:border-brand-gold transition-colors text-brand-light placeholder-brand-light/20" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-brand-gold mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-brand-gold/30 py-2 focus:outline-none focus:border-brand-gold transition-colors text-brand-light placeholder-brand-light/20" placeholder="How can I help you?"></textarea>
              </div>
              <Button type="submit" fullWidth className="mt-4">Send Message</Button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;