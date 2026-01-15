import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', onClick, className = '' }) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--radius-sm)',
    fontWeight: 500,
    transition: 'all 0.2s ease',
  };

  const variants = {
    primary: { background: 'var(--primary)', color: 'white' },
    secondary: { background: 'var(--bg-element)', color: 'var(--text-secondary)' },
    ghost: { background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--bg-element)' },
    danger: { background: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', border: '1px solid var(--danger)' }
  };

  const sizes = {
    sm: { padding: '0.25rem 0.75rem', fontSize: '0.875rem' },
    md: { padding: '0.5rem 1rem', fontSize: '0.95rem' },
    lg: { padding: '0.75rem 1.5rem', fontSize: '1rem' }
  };

  return (
    <button 
      onClick={onClick}
      className={className}
      style={{ ...baseStyle, ...variants[variant], ...sizes[size] }}
    >
      {children}
    </button>
  );
};

export default Button;