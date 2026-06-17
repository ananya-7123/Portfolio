import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', href, onClick, className = '' }) => {
  const baseClass = `custom-btn btn-${variant} ${className}`;

  if (href) {
    // If it's a link to a section, use a tag
    return (
      <a href={href} className={baseClass}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
};

export default Button;
