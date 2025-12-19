import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-heading font-medium transition-all duration-300 ease-out rounded-lg focus:outline-none focus:ring-4 focus:ring-brand-500/20 disabled:opacity-60 disabled:cursor-not-allowed transform active:scale-[0.98] relative overflow-hidden group";
  
  // Refined Lavender/Purple variants
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-stripe hover:shadow-stripe-hover hover:-translate-y-0.5 border border-transparent before:absolute before:inset-0 before:bg-gradient-to-tr before:from-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity",
    secondary: "bg-white dark:bg-navy-800 text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-white border border-cream-200 dark:border-navy-700 hover:border-brand-200 dark:hover:border-brand-700 shadow-sm hover:shadow-md",
    ghost: "bg-transparent text-slate-500 hover:bg-cream-100 dark:hover:bg-navy-800 hover:text-brand-900 dark:hover:text-white",
    danger: "bg-white dark:bg-navy-800 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 border border-cream-200 dark:border-navy-700 hover:border-red-200 shadow-sm",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 h-8",
    md: "text-sm px-5 py-2.5 h-10", 
    lg: "text-base px-8 py-3.5 h-12",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      <span className="relative z-10 flex items-center">{children}</span>
    </button>
  );
};