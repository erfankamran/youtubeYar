import React from 'react';
import { Search, Moon, Sun, Menu, X, PlaySquare } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
  onNavigate: (slug: string) => void;
  currentSlug: string;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  onOpenSearch,
  onOpenMobileMenu,
  isMobileMenuOpen,
  onNavigate,
  currentSlug,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden flex items-center justify-center h-10 w-10 rounded-lg text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            aria-label={isMobileMenuOpen ? 'بستن منو' : 'باز کردن منوی ناوبری'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-right group focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm transition-transform group-hover:scale-105">
              <PlaySquare className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-zinc-900 dark:text-white">
                YouTube Docs
              </span>
              <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                مستندات یوتیوب فارسی
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: 4–6 clean text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <button
            onClick={() => onNavigate('docs/start/getting-started')}
            className={`transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
              currentSlug.startsWith('docs/start') ? 'text-red-600 font-semibold dark:text-red-400' : ''
            }`}
          >
            شروع
          </button>
          <button
            onClick={() => onNavigate('docs/solve/solve-overview')}
            className={`transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
              currentSlug.startsWith('docs/solve') ? 'text-red-600 font-semibold dark:text-red-400' : ''
            }`}
          >
            دکتر یوتیوب
          </button>
          <button
            onClick={() => onNavigate('docs/resources/roadmaps')}
            className={`transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
              currentSlug === 'docs/resources/roadmaps' ? 'text-red-600 font-semibold dark:text-red-400' : ''
            }`}
          >
            نقشه‌های راه
          </button>
          <button
            onClick={() => onNavigate('docs/resources/decision-trees')}
            className={`transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
              currentSlug === 'docs/resources/decision-trees' ? 'text-red-600 font-semibold dark:text-red-400' : ''
            }`}
          >
            درخت تصمیم
          </button>
          <button
            onClick={() => onNavigate('docs/resources/checklists')}
            className={`transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
              currentSlug === 'docs/resources/checklists' ? 'text-red-600 font-semibold dark:text-red-400' : ''
            }`}
          >
            چک‌لیست‌ها
          </button>
          <button
            onClick={() => onNavigate('docs/resources/templates')}
            className={`transition-colors hover:text-zinc-900 dark:hover:text-zinc-100 ${
              currentSlug === 'docs/resources/templates' ? 'text-red-600 font-semibold dark:text-red-400' : ''
            }`}
          >
            قالب‌ها
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions (Search trigger + Dark Mode) */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100/70 px-3 py-1.5 text-xs text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 transition-colors"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">جستجو در مستندات...</span>
            <kbd className="hidden sm:inline-block rounded bg-white px-1.5 py-0.5 text-[10px] font-mono font-medium text-zinc-600 shadow-sm border border-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              Ctrl+K
            </kbd>
          </button>

          <button
            onClick={onToggleDarkMode}
            className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition-colors"
            aria-label={darkMode ? 'حالت روشن' : 'حالت تاریک'}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

      </div>
    </header>
  );
};
