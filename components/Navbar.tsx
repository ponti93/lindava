import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Socials', href: '#socials' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-brand-light/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="font-serif text-2xl md:text-3xl text-brand-dark font-bold tracking-tight z-50 relative">
            Linda<span className="text-brand-gold">.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-sans uppercase tracking-widest text-brand-dark hover:text-brand-gold transition-colors font-bold"
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" className="!px-6 !py-2 !text-xs" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
              Book a Call
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-brand-dark z-50 relative focus:outline-none" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-brand-light z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            className="font-serif text-4xl text-brand-dark hover:text-brand-gold transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <Button variant="primary" onClick={() => { setIsOpen(false); document.getElementById('contact')?.scrollIntoView(); }}>
          Book a Call
        </Button>
      </div>
    </>
  );
};

export default Navbar;