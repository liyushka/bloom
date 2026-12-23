import React from 'react';

const SLOGANS = [
  'FLOWERS MAKE MOMENTS BEAUTIFUL',
  'BLOOM WITH LOVE',
  'MADE WITH NATURE',
  'EVERY FLOWER TELLS A STORY',
  'YOUR BEAUTIFUL MOMENT STARTS HERE',
];

export default function Ribbon({ className = '' }) {
  const repeated = [...SLOGANS, ...SLOGANS, ...SLOGANS];

  return (
    <div className={`blossom-ribbon ${className}`} aria-label="BLOSSOM slogans">
      <div className="ribbon-track">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="ribbon-item">
            ❀ {text} ✿
          </span>
        ))}
      </div>
    </div>
  );
}