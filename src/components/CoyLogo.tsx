import React from 'react';

interface CoyLogoProps {
  className?: string;
}

export function CoyLogo({ className = '' }: CoyLogoProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-tight text-gray-900 select-none ${className}`}
      aria-label="Coy"
    >
      <span>coy</span>
      <span
        className="inline-block w-2 h-2 rounded-full bg-[#ff3d81] ml-0.5 mb-0.5"
        aria-hidden="true"
      />
    </span>
  );
}
