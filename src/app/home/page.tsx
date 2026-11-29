import Link from 'next/link';
import { CoyLogo } from '@/components/CoyLogo';

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col bg-white px-5 pt-5 animate-fade-in">
      <header>
        <CoyLogo className="text-2xl" />
        <h1 className="mt-4 text-[34px] font-extrabold leading-none tracking-tight text-black">
          Home
        </h1>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center pb-10 text-center">
        <p className="text-sm text-[#6B687A]">Home tab — coming soon</p>
        <Link
          href="/discover"
          className="mt-5 inline-flex items-center justify-center rounded-full border-2 border-black bg-[#FF3E7F] px-6 py-2.5 text-sm font-bold text-black shadow-[2px_3px_0_#000] transition-transform active:translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
        >
          Go to Discover
        </Link>
      </div>
    </div>
  );
}
