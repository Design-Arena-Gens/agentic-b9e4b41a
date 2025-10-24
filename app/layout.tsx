import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SDE Guide | Agentic',
  description: 'A practical, interactive roadmap to become a Software Development Engineer (SDE).'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <header className="mb-10 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 text-brand-700 font-semibold">
              <span className="badge">SDE Guide</span>
              <span className="hidden sm:inline">Agentic</span>
            </a>
            <nav className="flex items-center gap-4 text-sm text-gray-600">
              <a href="#roadmap" className="hover:text-brand-700">Roadmap</a>
              <a href="#skills" className="hover:text-brand-700">Skills</a>
              <a href="#resources" className="hover:text-brand-700">Resources</a>
              <a href="#faq" className="hover:text-brand-700">FAQ</a>
            </nav>
          </header>
          {children}
          <footer className="mt-16 border-t pt-6 text-sm text-gray-500">
            Built with Next.js. Deployed on Vercel.
          </footer>
        </div>
      </body>
    </html>
  );
}
