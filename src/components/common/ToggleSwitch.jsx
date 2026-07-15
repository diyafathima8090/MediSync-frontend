import React from 'react';

export const ToggleSwitch = ({ checked, onChange, disabled = false, size = 'md' }) => {
  const sizes = {
    sm: { width: '32px', height: '18px', circle: '14px', translate: '14px' },
    md: { width: '44px', height: '24px', circle: '20px', translate: '20px' },
    lg: { width: '56px', height: '30px', circle: '26px', translate: '26px' }
  };
  
  const currentSize = sizes[size];
  
  return (
    <div 
      onClick={() => !disabled && onChange(!checked)}
      style={{
        width: currentSize.width,
        height: currentSize.height,
        backgroundColor: checked ? '#2563eb' : '#cbd5e1',
        borderRadius: '9999px',
        position: 'relative',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background-color 0.2s',
        opacity: disabled ? 0.5 : 1,
        flexShrink: 0
      }}
    >
      <div 
        style={{
          width: currentSize.circle,
          height: currentSize.circle,
          backgroundColor: 'white',
          borderRadius: '50%',
          position: 'absolute',
          top: '2px',
          left: '2px',
          transition: 'transform 0.2s',
          transform: checked ? `translateX(${currentSize.translate})` : 'translateX(0)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      />
    </div>
  );
};
