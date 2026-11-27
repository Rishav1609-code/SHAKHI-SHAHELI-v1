import React from 'react';

interface EmblemProps {
  className?: string;
}

/**
 * Custom Geometric Lotus & Loom Weave Emblem for SAKHI SAHELI in burnished antique gold (#C59B27).
 */
export const SakhiEmblem: React.FC<EmblemProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer architectural diamond weave frame */}
    <path
      d="M20 3L37 20L20 37L3 20L20 3Z"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    {/* Geometric lotus petals */}
    <path
      d="M20 9.5C22.4 13.6 22.4 18.2 20 22.5C17.6 18.2 17.6 13.6 20 9.5Z"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <path
      d="M20 22.5C23.5 18.8 27.6 18.2 30.2 20C27.2 22.4 23.8 23.6 20 22.5Z"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <path
      d="M20 22.5C16.5 18.8 12.4 18.2 9.8 20C12.8 22.4 16.2 23.6 20 22.5Z"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    {/* Center loom node */}
    <rect
      x="18.2"
      y="25.2"
      width="3.6"
      height="3.6"
      transform="rotate(45 20 27)"
      fill="currentColor"
    />
  </svg>
);

export const HairlineDiamondDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <span className="h-px w-12 bg-[#E8E2D9] dark:bg-[#2E2924]" />
    <span className="h-1.5 w-1.5 rotate-45 bg-[#C59B27]" />
    <span className="h-px w-12 bg-[#E8E2D9] dark:bg-[#2E2924]" />
  </div>
);
