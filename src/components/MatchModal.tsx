'use client';

import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { CURRENT_USER } from '@/lib/constants';

interface MatchModalProps {
  isOpen: boolean;
  matchedProfile: {
    id: number;
    name: string;
    photo: string;
  } | null;
  onClose: () => void;
}

export function MatchModal({
  isOpen,
  matchedProfile,
  onClose,
}: MatchModalProps) {
  const router = useRouter();
  const viewMatchesBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    viewMatchesBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !matchedProfile) {
    return null;
  }

  return (
    <div
      data-match-modal="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
      style={{
        backgroundImage:
          'radial-gradient(circle at center, rgba(236, 72, 153, 0.22) 0%, rgba(0, 0, 0, 0.72) 70%)',
      }}
    >
      <div className="w-full max-w-[360px] flex flex-col items-center text-center animate-modal-enter">
        <h2
          id="match-modal-title"
          className="text-3xl font-extrabold text-white tracking-tight"
        >
          🎉 It&apos;s a Match!
        </h2>
        <p className="text-base text-white/90 mt-2">
          You and {matchedProfile.name} liked each other!
        </p>

        {/* Circular Photos */}
        <div className="flex items-center justify-center gap-4 my-8">
          <img
            src={CURRENT_USER.photo}
            alt={CURRENT_USER.name}
            className="w-20 h-20 rounded-full object-cover border-[3px] border-white animate-pulse-glow"
          />
          <span className="text-2xl select-none" aria-hidden="true">
            💕
          </span>
          <img
            src={matchedProfile.photo}
            alt={matchedProfile.name}
            className="w-20 h-20 rounded-full object-cover border-[3px] border-white animate-pulse-glow"
          />
        </div>

        {/* CTAs */}
        <div className="w-full flex flex-col gap-3">
          <button
            ref={viewMatchesBtnRef}
            type="button"
            onClick={() => {
              onClose();
              router.push('/matches');
            }}
            className="w-full rounded-full border-2 border-black bg-[#FF3E7F] py-3.5 text-sm font-bold text-black shadow-[2px_3px_0_#000] transition-transform active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            View Matches
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-full border border-white/70 hover:bg-white/10 text-white font-semibold py-3.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Keep Swiping
          </button>
        </div>
      </div>
    </div>
  );
}
