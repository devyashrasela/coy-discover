import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import '@/styles/globals.css';
import { TabBar } from '@/components/TabBar';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Coy',
  description: 'Swipe-based discovery for Coy',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolage.className}>
      <body className="min-h-screen bg-white">
        <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col bg-white">
          <main className="flex flex-1 flex-col pb-[calc(88px+env(safe-area-inset-bottom))]">
            {children}
          </main>
        </div>
        <TabBar />
      </body>
    </html>
  );
}
