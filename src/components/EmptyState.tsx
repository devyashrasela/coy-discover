import Link from 'next/link';
import React from 'react';

export function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center animate-fade-in">
      <div className="mb-4 text-6xl" aria-hidden="true">
        😴
      </div>
      <h2 className="text-xl font-bold text-black">You&apos;ve seen everyone!</h2>
      <p className="mt-2 max-w-[260px] text-sm text-[#6B687A]">
        Check back later for new people to discover
      </p>
      <Link
        href="/matches"
        className="mt-6 inline-flex items-center justify-center rounded-full border-2 border-black bg-[#FF3E7F] px-7 py-3 text-sm font-bold text-black shadow-[2px_3px_0_#000] transition-transform active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
      >
        View Your Matches
      </Link>
    </div>
  );
}
