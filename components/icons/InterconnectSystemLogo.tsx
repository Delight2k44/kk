
import React from 'react';

const InterconnectSystemLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 250 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    {/* Icon */}
    <path d="M20 0C9 0 0 9 0 20s9 20 20 20 20-9 20-20S31 0 20 0zm0 36c-8.8 0-16-7.2-16-16S11.2 4 20 4s16 7.2 16 16-7.2 16-16 16z" />
    <circle cx="20" cy="20" r="5" />
    <path d="M20 8.5v-5m0 33v-5m11.5-6.5h5m-33 0h5" />
    {/* Text */}
    <text x="55" y="28" fontFamily="sans-serif" fontSize="24" fontWeight="bold">
      INTERCONNECT
    </text>
    <text x="200" y="28" fontFamily="sans-serif" fontSize="24" fontWeight="300">
      SYSTEM
    </text>
  </svg>
);

export default InterconnectSystemLogo;
