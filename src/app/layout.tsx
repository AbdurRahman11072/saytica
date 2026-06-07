import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Saytica Eval Console',
  description: 'AI model evaluation and training data platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="sticky top-0 z-50 backdrop-blur-lg border-b border-[var(--color-border)] bg-[var(--color-background)]/80">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-xl font-bold text-gradient">
                Saytica Eval
              </Link>
              <div className="flex items-center gap-4">
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Leaderboard
                </Link>
                <Link href="/tasks" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Task Board
                </Link>
              </div>
            </div>
            <div className="flex items-center">
              <div className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                v1.0 Beta
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-6 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
