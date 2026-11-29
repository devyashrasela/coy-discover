'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

function HomeIcon({ className }: { className?: string }) {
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
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
    </svg>
  );
}

function DiscoverIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1z" />
    </svg>
  );
}

function ProfileIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v1" />
    </svg>
  );
}

const TABS = [
  { href: '/home', label: 'Home', Icon: HomeIcon },
  { href: '/discover', label: 'Discover', Icon: DiscoverIcon },
  { href: '/profile', label: 'Profile', Icon: ProfileIcon },
] as const;

export function TabBar() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[data-match-modal="true"]')) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'h') router.push('/home');
      else if (key === 'd') router.push('/discover');
      else if (key === 'm') router.push('/matches');
      else if (key === 'p') router.push('/profile');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-50 w-full border-t-[1.5px] border-black bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid h-[72px] max-w-[480px] grid-cols-3 items-center px-3">
        {TABS.map(({ href, label, Icon }) => {
          const isActive =
            pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center gap-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-xl"
            >
              <span
                className={`flex items-center justify-center rounded-full px-5 py-1.5 transition-all ${
                  isActive
                    ? 'border-2 border-black bg-[#FF3E7F] text-black shadow-[2px_3px_0_#000]'
                    : 'text-[#6B687A]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                className={`text-xs leading-none ${
                  isActive
                    ? 'font-bold text-black'
                    : 'font-medium text-[#6B687A]'
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
