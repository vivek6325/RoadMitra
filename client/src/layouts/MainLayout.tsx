import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { StatusBadge } from '../components/ui/StatusBadge';

export interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="bg-tactical-grid flex min-h-screen flex-col bg-canvas text-slate-100">
      {/* Responsive Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/35 bg-surface-1 text-amber-400 shadow-lg shadow-amber-500/10">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-tight text-slate-50 uppercase">
                Road<span className="text-amber-400">Mitra</span>
              </span>
              <span className="block text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                Highway Assistance
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <StatusBadge tone="amber">Phase 01 · Foundation</StatusBadge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border-subtle bg-canvas/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>RoadMitra · Independent MERN Stack Capstone Rebuild</p>
          <p className="text-slate-500">Emergency Helplines (India): 112 · 1033 NHAI</p>
        </div>
      </footer>
    </div>
  );
};
