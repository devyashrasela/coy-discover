'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { CoyLogo } from '@/components/CoyLogo';
import { ProfileCard } from '@/components/ProfileCard';
import { SwipeButtons } from '@/components/SwipeButtons';
import { EmptyState } from '@/components/EmptyState';
import { MatchModal } from '@/components/MatchModal';
import { Profile, SwipeAction, SwipeResponse } from '@/lib/types';

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [matchCount, setMatchCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);
  const [triggerSwipe, setTriggerSwipe] = useState<{
    id: number;
    action: SwipeAction;
  } | null>(null);
  const [shakeCardId, setShakeCardId] = useState<number | null>(null);
  const [matchModal, setMatchModal] = useState<{
    isOpen: boolean;
    matchedProfile: { id: number; name: string; photo: string } | null;
  }>({
    isOpen: false,
    matchedProfile: null,
  });

  useEffect(() => {
    let active = true;

    async function loadInitialData() {
      try {
        const [feedRes, matchesRes] = await Promise.all([
          fetch('/api/feed', { cache: 'no-store' }),
          fetch('/api/matches', { cache: 'no-store' }),
        ]);

        if (feedRes.ok) {
          const feedData = await feedRes.json();
          if (active) setProfiles(feedData.profiles ?? []);
        }

        if (matchesRes.ok) {
          const matchesData = await matchesRes.json();
          if (active) setMatchCount((matchesData.matches ?? []).length);
        }
      } catch (err) {
        console.error('Failed to load discover feed:', err);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    loadInitialData();
    return () => {
      active = false;
    };
  }, []);

  const commitSwipe = useCallback(
    async (profile: Profile, action: SwipeAction) => {
      try {
        const res = await fetch('/api/swipe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profileId: profile.id, action }),
        });

        if (res.ok) {
          const data: SwipeResponse = await res.json();
          if (data.matched && data.matchedProfile) {
            setMatchCount((count) => count + 1);
            setTimeout(() => {
              setMatchModal({
                isOpen: true,
                matchedProfile: data.matchedProfile!,
              });
            }, 220);
          }
        }
      } catch (err) {
        console.error('Swipe request failed:', err);
      }
    },
    []
  );

  const handleCardGestureSwipe = useCallback(
    (action: SwipeAction) => {
      const current = profiles[0];
      if (!current || isSwiping) return;

      setIsSwiping(true);
      commitSwipe(current, action);

      setTimeout(() => {
        setProfiles((prev) => prev.slice(1));
        setTriggerSwipe(null);
        setIsSwiping(false);
      }, 280);
    },
    [profiles, isSwiping, commitSwipe]
  );

  const handleButtonOrKeySwipe = useCallback(
    (action: SwipeAction) => {
      const current = profiles[0];
      if (!current || isSwiping || matchModal.isOpen) return;

      setIsSwiping(true);

      if (action === 'pass') {
        setShakeCardId(current.id);
        setTimeout(() => {
          setShakeCardId(null);
          setTriggerSwipe({ id: current.id, action });
          commitSwipe(current, action);

          setTimeout(() => {
            setProfiles((prev) => prev.slice(1));
            setTriggerSwipe(null);
            setIsSwiping(false);
          }, 300);
        }, 120);
      } else {
        setTriggerSwipe({ id: current.id, action });
        commitSwipe(current, action);

        setTimeout(() => {
          setProfiles((prev) => prev.slice(1));
          setTriggerSwipe(null);
          setIsSwiping(false);
        }, 300);
      }
    },
    [profiles, isSwiping, matchModal.isOpen, commitSwipe]
  );

  // Keyboard shortcuts: ArrowRight / Enter / Space => Like, ArrowLeft / Backspace => Pass
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (matchModal.isOpen) return;
      if (profiles.length === 0 || isSwiping) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleButtonOrKeySwipe('like');
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        e.preventDefault();
        handleButtonOrKeySwipe('pass');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [profiles.length, isSwiping, matchModal.isOpen, handleButtonOrKeySwipe]);

  const topProfile = profiles[0];
  const visibleStack = profiles.slice(0, 3);

  return (
    <div className="flex-1 flex flex-col bg-white animate-fade-in">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white px-5 pb-2 pt-5">
        <div className="flex items-center justify-between">
          <CoyLogo className="text-2xl" />
          <Link
            href="/matches"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3F8] px-3.5 py-1.5 text-xs font-bold text-black transition-colors hover:bg-[#ECE8F1] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            <svg
              className="h-3.5 w-3.5 text-[#FF3E7F]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            Matches
            <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] leading-none">
              {matchCount}
            </span>
          </Link>
        </div>
        <h1 className="mt-2 text-[28px] font-extrabold tracking-tight text-black">
          Discover
        </h1>
      </header>

      {/* Screen reader live announcement */}
      <div className="sr-only" aria-live="polite">
        {topProfile ? `Showing ${topProfile.name}, age ${topProfile.age}` : ''}
      </div>

      {/* Main Content */}
      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-4 border-pink-200 border-t-pink-400 animate-spin" />
        </div>
      ) : profiles.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-between px-4 pt-4 pb-2">
          {/* Card Stack */}
          <div className="relative w-[92%] max-w-[390px] aspect-[3/4] my-auto">
            {[...visibleStack].reverse().map((profile) => {
              const stackIndex = visibleStack.findIndex(
                (p) => p.id === profile.id
              );
              const activeTrigger =
                triggerSwipe && triggerSwipe.id === profile.id
                  ? triggerSwipe.action
                  : null;

              return (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  stackIndex={stackIndex}
                  onSwipe={handleCardGestureSwipe}
                  triggerSwipe={activeTrigger}
                  disabled={isSwiping || matchModal.isOpen}
                  shake={shakeCardId === profile.id}
                />
              );
            })}
          </div>

          {/* Action Buttons */}
          <SwipeButtons
            onPass={() => handleButtonOrKeySwipe('pass')}
            onLike={() => handleButtonOrKeySwipe('like')}
            disabled={isSwiping || matchModal.isOpen}
          />
        </div>
      )}

      {/* Match Modal */}
      <MatchModal
        isOpen={matchModal.isOpen}
        matchedProfile={matchModal.matchedProfile}
        onClose={() =>
          setMatchModal({ isOpen: false, matchedProfile: null })
        }
      />
    </div>
  );
}
