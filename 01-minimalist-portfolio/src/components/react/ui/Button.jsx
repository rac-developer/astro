import React from 'react';

export default function Button({ 
  onClick, 
  children, 
  variant = 'primary', 
  className = '', 
  title, 
  type="button" 
}) {
  
  const variants = {
    primary: "btn btn-primary",
    secondary: "btn btn-secondary",
    ghost: "btn btn-ghost",
    danger: "btn btn-danger",
    dashed: "add-button",
    minimal: "btn-minimal" 
  };

  const variantClass = variants[variant] || variants.primary;

  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`${variantClass} ${className}`}
      title={title}
    >
      {children}
    </button>
  );
}