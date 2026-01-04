import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  align = 'center',
  light = false
}) => {
  const alignment = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <div className={`mb-12 ${alignment[align]} relative z-10`}>
      {subtitle && (
        <span className={`block text-xs uppercase tracking-[0.3em] mb-2 font-sans ${light ? 'text-brand-gold' : 'text-brand-brown'}`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-4xl md:text-5xl font-serif font-bold ${light ? 'text-brand-light' : 'text-brand-dark'}`}>
        {title}
      </h2>
      <div className={`h-0.5 w-24 bg-brand-gold mt-4 ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  );
};