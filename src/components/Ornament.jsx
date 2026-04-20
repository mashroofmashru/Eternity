import React from 'react';

export default function Ornament({ palette, delay }) {
  return (
    <div className="animate-fadeIn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '24px 0', animationDelay: delay }}>
      <div style={{ height: '1px', width: '60px', backgroundColor: palette.accent, opacity: 0.5 }}></div>
      <svg width="24" height="24" viewBox="0 0 24 24" style={{ margin: '0 12px' }}>
        <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke={palette.accent} strokeWidth="1"/>
        <circle cx="12" cy="12" r="2" fill={palette.accent} />
      </svg>
      <div style={{ height: '1px', width: '60px', backgroundColor: palette.accent, opacity: 0.5 }}></div>
    </div>
  );
}
