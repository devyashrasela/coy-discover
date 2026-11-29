'use client';

import React, { useState } from 'react';

interface SwipeButtonsProps {
  onPass: () => void;
  onLike: () => void;
  disabled?: boolean;
}

export function SwipeButtons({
  onPass,
  onLike,
  disabled = false,
}: SwipeButtonsProps) {
  const [burstKey, setBurstKey] = useState(0);

  const handleLikeClick = () => {
    if (disabled) return;
    setBurstKey((k) => k + 1);
    onLike();
  };

  return (
    <div className="flex items-center justify-center gap-7 py-3">
      {/* Pass Button */}
      <button
        type="button"
        onClick={onPass}
        disabled={disabled}
        aria-label="Pass on profile"
        title="Pass (←)"
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-black bg-white text-[#E23131] shadow-[2px_3px_0_#000] transition-transform duration-150 ease-out hover:scale-105 active:translate-y-0.5 active:scale-95 disabled:pointer-events-none disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 sm:h-14 sm:w-14"
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Like Button */}
      <div className="relative">
        {burstKey > 0 && (
          <div
            key={burstKey}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="absolute -left-2 text-pink-400 text-sm animate-float-heart">
              ♥
            </span>
            <span
              className="absolute text-pink-500 text-base animate-float-heart"
              style={{ animationDelay: '60ms' }}
            >
              ♥
            </span>
            <span
              className="absolute -right-2 text-pink-400 text-sm animate-float-heart"
              style={{ animationDelay: '120ms' }}
            >
              ♥
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={handleLikeClick}
          disabled={disabled}
          aria-label="Like profile"
          title="Like (→)"
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-black bg-white text-[#FF3E7F] shadow-[2px_3px_0_#000] transition-transform duration-150 ease-out hover:scale-105 active:translate-y-0.5 active:scale-95 disabled:pointer-events-none disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 sm:h-14 sm:w-14"
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
