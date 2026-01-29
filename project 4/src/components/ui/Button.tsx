import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'neon';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  loading = false
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 relative overflow-hidden';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white focus:ring-primary-500 shadow-lg hover:shadow-xl',
    secondary: 'bg-secondary-700 hover:bg-secondary-600 text-white focus:ring-secondary-500 border border-secondary-600 hover:border-secondary-500',
    accent: 'bg-gradient-to-r from-accent-400 to-accent-500 hover:from-accent-300 hover:to-accent-400 text-white focus:ring-accent-400 shadow-neon hover:shadow-neon-lg',
    outline: 'border-2 border-white/30 hover:border-accent-400 text-white hover:text-accent-400 hover:bg-accent-400/10 focus:ring-accent-400 hover:shadow-neon backdrop-blur-sm',
    neon: 'bg-gradient-to-r from-accent-400 to-neon-purple hover:from-accent-300 hover:to-neon-purple text-white focus:ring-accent-400 shadow-neon hover:shadow-neon-lg animate-pulse-glow'
  };

  const sizeClasses = {
    sm: 'px-4 py-3 text-sm gap-2',
    md: 'px-4 py-3 text-base gap-2',
    lg: 'px-4 py-3 text-lg gap-2'
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {loading && (
        <div className="absolute inset-0 bg-current opacity-20 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <span className={`flex items-center justify-center gap-2 ${loading ? 'opacity-0' : ''}`}>
        {children}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled || loading}>
      {content}
    </button>
  );
};

export default Button;