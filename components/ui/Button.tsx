import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-serif tracking-wide transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm uppercase font-semibold";
  
  const variants = {
    primary: "bg-brand-dark text-brand-gold border border-brand-gold hover:bg-brand-gold hover:text-brand-dark shadow-lg",
    secondary: "bg-brand-gold text-brand-dark hover:bg-white hover:text-brand-dark shadow-md",
    outline: "border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-light",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};