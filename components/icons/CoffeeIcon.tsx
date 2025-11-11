
import React from 'react';

export const CoffeeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M10 2v2" />
    <path d="M14 2v2" />
    <path d="M18 8h2a4 4 0 0 1 0 8h-2" />
    <path d="M8 8H4a4 4 0 0 0 0 8h4" />
    <path d="M14.5 18.5a4.5 4.5 0 0 0 0-9h-5a4.5 4.5 0 0 0 0 9h5Z" />
    <path d="M7 4v2" />
  </svg>
);
