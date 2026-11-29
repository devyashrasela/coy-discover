'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CoyLogo } from '@/components/CoyLogo';
import { MatchCard } from '@/components/MatchCard';
import { MatchedProfile } from '@/lib/types';

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchedProfile[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    async function loadMatches() {
      try {
        const res = await fetch('/api/matches', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (active) setMatches(data.matches ?? []);
        }
      } catch (err) {
        console.error('Failed to load matches:', err);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    loadMatches();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-1 flex-col bg-white px-5 pt-5 animate-fade-in">
      <header className="mb-5">
        <CoyLogo className="text-2xl" />
        <div className="mt-3 flex items-end justify-between gap-3">
          <h1 className="text-[34px] font-extrabold leading-none tracking-tight text-black">
            Matches
          </h1>
          {!isLoading && matches.length > 0 && (
            <span className="mb-1 rounded-full bg-[#F5F3F8] px-3 py-1 text-xs font-bold text-[#6B687A]">
              {matches.length}
            </span>
          )}
        </div>
      </header>

      {isLoading ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-pink-200 border-t-[#FF3E7F]" />
        </div>
      ) : matches.length > 0 ? (
        <div className="flex-1 overflow-y-auto">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#6B687A]">
            Start a chat
          </p>
          {matches.map((match, index) => (
            <MatchCard key={match.id} match={match} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-2 rounded-2xl bg-[#F5F3F8] px-6 py-8 text-center">
          <h2 className="text-base font-bold text-black">No matches yet</h2>
          <p className="mx-auto mt-2 max-w-[280px] text-sm leading-relaxed text-[#6B687A]">
            When you and someone else like each other on Discover, it will be a
            match and appear here.
          </p>
          <Link
            href="/discover"
            className="mt-5 inline-flex items-center justify-center rounded-full border-2 border-black bg-[#FF3E7F] px-6 py-2.5 text-sm font-bold text-black shadow-[2px_3px_0_#000] transition-transform active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            Go to Discover
          </Link>
        </div>
      )}
    </div>
  );
}
