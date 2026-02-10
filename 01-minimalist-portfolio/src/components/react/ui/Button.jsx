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
    primary: "btn btn-primary",     // Estilo estándar + color oscuro
    secondary: "btn btn-secondary", // Estilo estándar + color gris
    ghost: "btn btn-ghost",         // Estilo estándar + borde (Editar)
    danger: "btn btn-danger",       // Estilo estándar + borde (Eliminar)
    dashed: "add-button"            
  };

  const variantClass = variants[variant] || variants.primary;

  return (
    <button 
      type={type}
      onClick={onClick} 
      // Si es "dashed", usa .add-button. Si es otro, usa .btn + .btn-variant
      className={`${variantClass} ${className}`}
      title={title}
    >
      {children}
    </button>
  );
}