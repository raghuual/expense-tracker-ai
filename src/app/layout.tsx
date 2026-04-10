import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'ExpenseTracker – Personal Finance',
  description: 'Track and manage your personal expenses with ease.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {/* Desktop layout: offset for sidebar */}
        <div className="md:ml-64">
          {/* Mobile: offset for top header */}
          <div className="pt-16 md:pt-0 pb-20 md:pb-0">
            <main className="min-h-screen p-4 md:p-8 max-w-6xl">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
