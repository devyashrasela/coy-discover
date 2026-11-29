'use client';

import React, { useState } from 'react';
import { CoyLogo } from '@/components/CoyLogo';
import { CURRENT_USER } from '@/lib/constants';

function Card({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl bg-[#F5F3F8] px-5 py-4 ${className}`}>
      {children}
    </div>
  );
}

export default function ProfilePage() {
  const [alertsOn, setAlertsOn] = useState(true);
  const [copied, setCopied] = useState(false);

  const inviteLink = 'https://app.getcoy.com/i/whyeqrf';

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-white px-5 pt-5 animate-fade-in">
      <header className="mb-6">
        <CoyLogo className="text-2xl" />
        <h1 className="mt-4 text-[40px] font-extrabold leading-none tracking-tight text-black">
          You
        </h1>
      </header>

      <div className="flex flex-1 flex-col gap-3 pb-8">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-black">First name</p>
              <p className="mt-0.5 text-sm text-[#6B687A]">{CURRENT_USER.name}</p>
            </div>
            <button
              type="button"
              className="shrink-0 text-sm font-semibold text-black underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              Change
            </button>
          </div>
        </Card>

        <Card>
          <p className="text-base font-bold text-black">Your number</p>
          <p className="mt-0.5 text-sm text-[#6B687A]">+91 91311 97433</p>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-black">Email</p>
              <p className="mt-0.5 max-w-[240px] text-sm leading-snug text-[#6B687A]">
                Add it so people who only have your email can find you.
              </p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-full border-2 border-black bg-white px-5 py-2 text-sm font-bold text-black shadow-[2px_3px_0_#000] transition-transform active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              Add
            </button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-black">Alerts</p>
              <p className="mt-0.5 max-w-[250px] text-sm leading-snug text-[#6B687A]">
                When someone new adds you, it&apos;s a match, or someone writes
                to you.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={alertsOn}
              aria-label="Toggle alerts"
              onClick={() => setAlertsOn((value) => !value)}
              className={`relative h-8 w-14 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 ${
                alertsOn ? 'bg-[#FF3E7F]' : 'bg-[#D9D5DF]'
              }`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${
                  alertsOn ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-black">Invite link</p>
              <p className="mt-0.5 truncate text-sm text-[#6B687A]">
                {inviteLink}
              </p>
            </div>
            <button
              type="button"
              onClick={copyInviteLink}
              className="shrink-0 text-sm font-semibold text-black underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-black">Blocked</p>
              <p className="mt-0.5 text-sm text-[#6B687A]">Nobody</p>
            </div>
            <span className="text-xl leading-none text-[#6B687A]" aria-hidden="true">
              ›
            </span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-black">Help and feedback</p>
              <p className="mt-0.5 text-sm leading-snug text-[#6B687A]">
                Ask a question, report a problem or a safety concern
              </p>
            </div>
            <span className="text-xl leading-none text-[#6B687A]" aria-hidden="true">
              ›
            </span>
          </div>
        </Card>

        <div className="mt-3 flex items-center gap-5">
          <button
            type="button"
            className="rounded-full border-2 border-black bg-white px-6 py-2.5 text-sm font-bold text-black shadow-[2px_3px_0_#000] transition-transform active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            Log out
          </button>
          <button
            type="button"
            className="text-sm font-semibold text-[#E23131] underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            Delete account
          </button>
        </div>

        <footer className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#6B687A]">
          <span className="underline underline-offset-2">Terms</span>
          <span className="underline underline-offset-2">Privacy</span>
          <span className="underline underline-offset-2">
            Refunds and Cancellations
          </span>
          <span className="underline underline-offset-2">Stop messages</span>
          <span className="underline underline-offset-2">Contact</span>
          <p className="w-full text-[#9B97A6]">
            © 2026 Fiquity Technology Pvt Ltd
          </p>
        </footer>
      </div>
    </div>
  );
}
