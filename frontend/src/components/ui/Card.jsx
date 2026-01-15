import React from 'react';

// A flexible card component with optional title and footer
const Card = ({ children, title, className = '', actions }) => {
  return (
    <div 
      className={`card ${className}`}
      style={{
        backgroundColor: 'var(--bg-panel)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(255,255,255,0.05)',
        padding: '1.5rem',
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      {(title || actions) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
          {title && <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{title}</h3>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div className="card-content">{children}</div>
    </div>
  );
};

export default Card;