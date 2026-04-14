import React from 'react';

export default function GGLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="ggGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#13549d" />
          <stop offset="100%" stopColor="#14ac84" />
        </linearGradient>
      </defs>
      <rect rx="16" width="100" height="100" fill="url(#ggGradient)" />
      {/* First G - left */}
      <path
        d="M28 35C28 28 33 22 43 22C49 22 53 24.5 55 27L50.5 31.5C49 29.5 46.5 27.5 43 27.5C36.5 27.5 33.5 32 33.5 37V42C33.5 47 36.5 51.5 43 51.5C46 51.5 48 50.5 49 49.5V44H43.5V39H54.5V52C52 54.5 48 57 43 57C33 57 28 51 28 44V35Z"
        fill="white"
      />
      {/* Second G - right */}
      <path
        d="M48 56C48 49 53 43 63 43C69 43 73 45.5 75 48L70.5 52.5C69 50.5 66.5 48.5 63 48.5C56.5 48.5 53.5 53 53.5 58V63C53.5 68 56.5 72.5 63 72.5C66 72.5 68 71.5 69 70.5V65H63.5V60H74.5V73C72 75.5 68 78 63 78C53 78 48 72 48 65V56Z"
        fill="white"
        opacity="0.85"
      />
      {/* Gold pendant accent */}
      <circle cx="50" cy="50" r="4" fill="#d4af37" opacity="0.9" />
      <line x1="50" y1="38" x2="50" y2="46" stroke="#d4af37" strokeWidth="1.5" opacity="0.7" />
    </svg>
  );
}
