'use client';

import React, { useEffect, useRef } from 'react';
import { useSpring, animated } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { Profile, SwipeAction } from '@/lib/types';

interface ProfileCardProps {
  profile: Profile;
  stackIndex: number;
  onSwipe: (action: SwipeAction) => void;
  triggerSwipe?: SwipeAction | null;
  disabled?: boolean;
  shake?: boolean;
}

const SWIPE_THRESHOLD = 100;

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

function CollegeIcon({ className }: { className?: string }) {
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
      <path d="M2 9.5L12 5l10 4.5-10 4.5L2 9.5z" />
      <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
      <path d="M22 9.5V15" />
    </svg>
  );
}

export function ProfileCard({
  profile,
  stackIndex,
  onSwipe,
  triggerSwipe = null,
  disabled = false,
  shake = false,
}: ProfileCardProps) {
  const isTop = stackIndex === 0;
  const swipedRef = useRef(false);

  const stackScale = stackIndex === 0 ? 1 : stackIndex === 1 ? 0.95 : 0.9;
  const stackY = stackIndex === 0 ? 0 : stackIndex === 1 ? 10 : 20;
  const stackOpacity = stackIndex === 0 ? 1 : stackIndex === 1 ? 0.95 : 0.85;

  const [{ x, y, rot, scale, opacity, likeOpacity, nopeOpacity }, api] =
    useSpring(() => ({
      x: 0,
      y: stackY,
      rot: 0,
      scale: stackScale,
      opacity: stackOpacity,
      likeOpacity: 0,
      nopeOpacity: 0,
      config: { tension: 350, friction: 30 },
    }));

  // Promote card smoothly when its stackIndex changes
  useEffect(() => {
    if (!swipedRef.current) {
      api.start({
        x: 0,
        y: stackY,
        rot: 0,
        scale: stackScale,
        opacity: stackOpacity,
        likeOpacity: 0,
        nopeOpacity: 0,
        config: { tension: 350, friction: 30 },
      });
    }
  }, [stackIndex, stackScale, stackY, stackOpacity, api]);

  // Handle programmatic swipe from buttons or keyboard shortcuts
  useEffect(() => {
    if (!isTop || !triggerSwipe || swipedRef.current) return;
    swipedRef.current = true;

    const dir = triggerSwipe === 'like' ? 1 : -1;
    const throwX =
      dir * (typeof window !== 'undefined' ? window.innerWidth + 240 : 720);

    api.start({
      x: throwX,
      rot: dir * 30,
      opacity: 0,
      likeOpacity: triggerSwipe === 'like' ? 1 : 0,
      nopeOpacity: triggerSwipe === 'pass' ? 1 : 0,
      config: { tension: 200, friction: 30 },
    });
  }, [isTop, triggerSwipe, api]);

  const bind = useDrag(
    ({ active, movement: [mx, my], velocity: [vx] }) => {
      if (!isTop || disabled || swipedRef.current) return;

      const isConfirmed =
        !active &&
        (Math.abs(mx) >= SWIPE_THRESHOLD ||
          (vx > 0.5 && Math.abs(mx) > 40));

      if (isConfirmed) {
        swipedRef.current = true;
        const action: SwipeAction = mx > 0 ? 'like' : 'pass';
        const dir = mx > 0 ? 1 : -1;
        const throwX =
          dir * (typeof window !== 'undefined' ? window.innerWidth + 240 : 720);

        api.start({
          x: throwX,
          y: my,
          rot: dir * 30,
          opacity: 0,
          likeOpacity: action === 'like' ? 1 : 0,
          nopeOpacity: action === 'pass' ? 1 : 0,
          config: {
            tension: 200,
            friction: 30,
            velocity: Math.max(Math.abs(vx), 1),
          },
        });

        onSwipe(action);
        return;
      }

      if (active) {
        api.start({
          x: mx,
          y: my * 0.3,
          rot: mx * 0.1,
          scale: 1.02,
          likeOpacity: mx > 0 ? Math.min(mx / SWIPE_THRESHOLD, 1) : 0,
          nopeOpacity: mx < 0 ? Math.min(Math.abs(mx) / SWIPE_THRESHOLD, 1) : 0,
          immediate: true,
        });
      } else {
        // Snap back to center
        api.start({
          x: 0,
          y: 0,
          rot: 0,
          scale: 1,
          likeOpacity: 0,
          nopeOpacity: 0,
          config: { tension: 500, friction: 30 },
        });
      }
    },
    {
      enabled: isTop && !disabled,
      filterTaps: true,
    }
  );

  const hasLocation = Boolean(profile.city || profile.college);

  return (
    <animated.div
      {...(isTop ? bind() : {})}
      style={{
        x,
        y,
        rotate: rot,
        scale,
        opacity,
        zIndex: 30 - stackIndex,
        touchAction: isTop ? 'none' : 'auto',
      }}
      className={`absolute inset-0 flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-black bg-white select-none ${
        isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      } ${shake && isTop ? 'animate-card-shake' : ''}`}
    >
      {/* Photo Area (top 65%) */}
      <div
        className="relative w-full h-[65%] bg-gray-200 bg-cover bg-center"
        style={{ backgroundImage: `url(${profile.photo})` }}
      >
        {/* Bottom Gradient Overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(transparent 50%, rgba(0,0,0,0.68) 100%)',
          }}
        />

        {/* LIKE Stamp */}
        <animated.div
          style={{ opacity: likeOpacity }}
          className="absolute top-6 left-5 -rotate-12 border-4 border-emerald-500 text-emerald-500 bg-white/10 backdrop-blur-[1px] px-4 py-1.5 rounded-lg font-extrabold text-3xl tracking-widest pointer-events-none"
        >
          LIKE
        </animated.div>

        {/* NOPE Stamp */}
        <animated.div
          style={{ opacity: nopeOpacity }}
          className="absolute top-6 right-5 rotate-12 border-4 border-red-500 text-red-500 bg-white/10 backdrop-blur-[1px] px-4 py-1.5 rounded-lg font-extrabold text-3xl tracking-widest pointer-events-none"
        >
          NOPE
        </animated.div>

        {/* Name, Age, Location */}
        <div className="absolute bottom-3.5 left-4 right-4 text-white">
          <h2 className="text-2xl font-bold leading-tight drop-shadow-sm">
            {profile.name}, {profile.age}
          </h2>
          {hasLocation && (
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-white/90">
              {profile.city && (
                <span className="inline-flex min-w-0 items-center gap-1">
                  <LocationIcon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{profile.city}</span>
                </span>
              )}
              {profile.college && (
                <span className="inline-flex min-w-0 items-center gap-1">
                  <CollegeIcon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{profile.college}</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Info Area (bottom 35%) */}
      <div className="flex-1 bg-white p-4 flex flex-col justify-between">
        <p className="text-sm text-gray-700 leading-relaxed line-clamp-2">
          {profile.bio}
        </p>

        <div
          role="list"
          aria-label="Interests"
          className="flex flex-wrap gap-2 mt-2"
        >
          {profile.interests.slice(0, 4).map((interest) => (
            <span
              key={interest}
              role="listitem"
              className="bg-pink-50 text-pink-600 border border-pink-200 rounded-full px-3 py-1 text-xs font-medium"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </animated.div>
  );
}
