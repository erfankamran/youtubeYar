import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { TableOfContents } from './components/layout/TableOfContents';
import { ArticleView } from './components/docs/ArticleView';
import { HomePage } from './components/home/HomePage';
import { ProblemSolver } from './components/doctor/ProblemSolver';
import { DecisionTreeViewer } from './components/resources/DecisionTreeViewer';
import { RoadmapsView } from './components/resources/RoadmapsView';
import { ChecklistsView } from './components/resources/ChecklistsView';
import { TemplatesView } from './components/resources/TemplatesView';
import { AnalyticsDashboard } from './components/resources/AnalyticsDashboard';
import { GlossaryView } from './components/resources/GlossaryView';
import { CommandPalette } from './components/search/CommandPalette';
import { ARTICLES_DATABASE } from './data/docsContent';
import { NAVIGATION_TREE } from './data/navigation';

export default function App() {
  // Navigation State with Hash Support
  const [currentSlug, setCurrentSlug] = useState<string>(() => {
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    return hash || 'home';
  });

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('yt_docs_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | undefined>(undefined);

  // Sync theme with HTML root class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('yt_docs_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('yt_docs_theme', 'light');
    }
  }, [darkMode]);

  // Sync hash change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash) {
        setCurrentSlug(hash);
      } else {
        setCurrentSlug('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (slug: string) => {
    window.location.hash = `#/${slug}`;
    setCurrentSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global keydown for Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute Flattened Document Sequence for Prev/Next
  const allDocList = useMemo(() => {
    const list: { id: string; title: string; slug: string }[] = [];
    NAVIGATION_TREE.forEach(cat => {
      cat.items.forEach(item => {
        list.push({ id: item.id, title: item.title, slug: item.slug });
      });
    });
    return list;
  }, []);

  // Resolve current article
  const articleId = currentSlug.split('/').pop() || '';
  const currentArticle = ARTICLES_DATABASE[articleId];

  // Resolve prev & next docs
  const currentIndex = allDocList.findIndex(d => d.slug === currentSlug);
  const prevDoc = currentIndex > 0 ? allDocList[currentIndex - 1] : undefined;
  const nextDoc = currentIndex >= 0 && currentIndex < allDocList.length - 1 ? allDocList[currentIndex + 1] : undefined;

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors">
      {/* Top Bar Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(prev => !prev)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(prev => !prev)}
        isMobileMenuOpen={isMobileMenuOpen}
        onNavigate={navigateTo}
        currentSlug={currentSlug}
      />

      {/* Main Container */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto relative">
        {/* Right Sidebar (RTL): Drawer on mobile for all pages, static column on desktop */}
        <Sidebar
          currentSlug={currentSlug}
          onNavigate={navigateTo}
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {currentSlug === 'home' ? (
          /* Homepage View */
          <main className="w-full">
            <HomePage
              onNavigate={navigateTo}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          </main>
        ) : (
          /* Documentation / Resource Views */
          <div className="flex-1 min-w-0 flex">
            {/* Central Content Area */}
            <main className="flex-1 min-w-0 flex justify-center">
              {currentSlug === 'docs/solve/solve-overview' ? (
                <ProblemSolver onNavigate={navigateTo} />
              ) : currentSlug === 'docs/resources/decision-trees' ? (
                <DecisionTreeViewer onNavigate={navigateTo} />
              ) : currentSlug === 'docs/resources/roadmaps' ? (
                <RoadmapsView onNavigate={navigateTo} />
              ) : currentSlug === 'docs/resources/checklists' ? (
                <ChecklistsView />
              ) : currentSlug === 'docs/resources/templates' ? (
                <TemplatesView />
              ) : currentSlug === 'docs/resources/analytics-demo' ? (
                <AnalyticsDashboard />
              ) : currentSlug === 'docs/reference/glossary' ? (
                <GlossaryView onNavigate={navigateTo} />
              ) : currentArticle ? (
                <ArticleView
                  article={currentArticle}
                  onNavigate={navigateTo}
                  prevDoc={prevDoc}
                  nextDoc={nextDoc}
                />
              ) : (
                /* Fallback for undefined route */
                <div className="py-16 px-4 text-center space-y-4">
                  <h2 className="text-xl font-bold">صفحه مورد نظر در حال آماده‌سازی است</h2>
                  <p className="text-xs text-zinc-500">
                    مستند انتخاب‌شده به زودی با تحلیل‌های بیشتر به‌روزرسانی می‌شود.
                  </p>
                  <button
                    onClick={() => navigateTo('home')}
                    className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900"
                  >
                    بازگشت به صفحه اصلی
                  </button>
                </div>
              )}
            </main>

            {/* Left Table Of Contents (Desktop only for Articles) */}
            {currentArticle && (
              <TableOfContents
                sections={currentArticle.sections}
                activeSectionId={activeSectionId}
                onSectionClick={scrollToSection}
                officialUrl={currentArticle.officialSource?.url}
              />
            )}
          </div>
        )}
      </div>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
}
