import React from 'react';

export default function Badge({ children, onRemove }) {
  // Ya no usamos variantes de color, usamos el CSS global .skill-badge o .skills span
  return (
    <span className="skill-badge">
      {children}
      {onRemove && (
        <button 
          type="button"
          onClick={onRemove} 
          className="skill-remove-btn" // Esta clase se oculta en @media print
          title="Eliminar"
        >
          ×
        </button>
      )}
    </span>
  );
}