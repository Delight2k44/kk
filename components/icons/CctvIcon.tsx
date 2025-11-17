
import React from 'react';

const CctvIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 10l4.55a2 2 0 01.45 2.12l-1.5 5.25A2 2 0 0116.5 19H7.5a2 2 0 01-2-2V7a2 2 0 012-2h3.29a1 1 0 01.7.29l3.5 3.5z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10V5a2 2 0 00-2-2H7a2 2 0 00-2 2v2" />
  </svg>
);

export default CctvIcon;
