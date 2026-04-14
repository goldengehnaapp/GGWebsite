import React from 'react';

const LOGO_URL = 'https://customer-assets.emergentagent.com/job_gehna-gold-market/artifacts/mptwsywb_image.png';

export default function GGLogo({ size = 40, className = '' }) {
  return (
    <img
      src={LOGO_URL}
      alt="Golden Gehna"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      style={{
        width: size,
        height: size,
        mixBlendMode: 'multiply',
        background: 'transparent',
      }}
    />
  );
}
