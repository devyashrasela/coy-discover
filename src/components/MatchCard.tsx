import React from 'react';
import { MatchedProfile } from '@/lib/types';

interface MatchCardProps {
  match: MatchedProfile;
  index: number;
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function MatchCard({ match, index }: MatchCardProps) {
  return (
    <article
      className="mb-3 flex items-center gap-3.5 rounded-2xl bg-[#F5F3F8] p-4 animate-fade-in"
      style={{ animationDelay: `${Math.min(index * 80, 400)}ms` }}
    >
      <img
        src={match.photo}
        alt={match.name}
        className="h-14 w-14 flex-shrink-0 rounded-full border border-black/10 object-cover"
      />
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-bold text-black">
          {match.name}, {match.age}
        </h3>
        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-[#6B687A]">
          <LocationIcon className="h-3 w-3 shrink-0" />
          <span className="truncate">
            {match.city ?? 'Nearby'}
            {match.college ? ` • ${match.college}` : ''}
          </span>
        </p>
        <p className="mt-1 truncate text-xs text-[#9B97A6]">{match.bio}</p>
      </div>
    </article>
  );
}
