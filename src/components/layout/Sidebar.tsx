import React, { useState, useEffect } from 'react';
import { NAVIGATION_TREE } from '../../data/navigation';
import { 
  Compass, Layers, PenTool, Sparkles, UploadCloud, 
  BarChart3, TrendingUp, DollarSign, Stethoscope, 
  BookOpen, FolderKanban, ChevronDown, ChevronLeft,
  Search, X, Home, Milestone, GitBranch, CheckSquare,
  FileText
} from 'lucide-react';

interface SidebarProps {
  currentSlug: string;
  onNavigate: (slug: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Compass,
  Layers,
  PenTool,
  Sparkles,
  UploadCloud,
  BarChart3,
  TrendingUp,
  DollarSign,
  Stethoscope,
  BookOpen,
  FolderKanban,
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentSlug,
  onNavigate,
  isOpen,
  onClose,
}) => {
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});
  const [sidebarFilter, setSidebarFilter] = useState('');

  // Lock body scroll on mobile when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isOpen]);

  const toggleCategory = (key: string) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const filteredTree = NAVIGATION_TREE.map(cat => {
    if (!sidebarFilter.trim()) return cat;
    const matchingItems = cat.items.filter(item => 
      item.title.toLowerCase().includes(sidebarFilter.toLowerCase()) ||
      item.slug.toLowerCase().includes(sidebarFilter.toLowerCase())
    );
    return {
      ...cat,
      items: matchingItems,
    };
  }).filter(cat => cat.items.length > 0 || !sidebarFilter.trim());

  const quickNav = [
    { label: 'صفحه اصلی', slug: 'home', icon: Home },
    { label: 'دکتر یوتیوب (عیب‌یابی)', slug: 'docs/solve/solve-overview', icon: Stethoscope, highlight: true },
    { label: 'نقشه‌های راه (۰ تا ۱۰۰k)', slug: 'docs/resources/roadmaps', icon: Milestone },
    { label: 'درخت‌های تصمیم‌گیری', slug: 'docs/resources/decision-trees', icon: GitBranch },
    { label: 'چک‌لیست‌های تعاملی', slug: 'docs/resources/checklists', icon: CheckSquare },
    { label: 'قالب‌های آماده کپی', slug: 'docs/resources/templates', icon: FileText },
    { label: 'شبیه‌ساز آنالیتیکس', slug: 'docs/resources/analytics-demo', icon: BarChart3 },
    { label: 'واژه‌نامه تخصصی', slug: 'docs/reference/glossary', icon: BookOpen },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/70 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container (RTL Right side drawer on mobile, static on desktop when on doc pages) */}
      <aside
        className={`fixed top-0 bottom-0 right-0 z-50 w-80 max-w-[85vw] border-l border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 backdrop-blur-md transition-transform duration-300 ease-in-out flex flex-col ${
          currentSlug !== 'home'
            ? 'lg:static lg:top-16 lg:z-30 lg:w-72 lg:translate-x-0'
            : 'lg:hidden'
        } ${isOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'}`}
      >
        {/* Mobile-only Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white font-bold text-xs">
              YT
            </div>
            <span className="text-sm font-bold text-zinc-900 dark:text-white">
              منوی ناوبری یوتیوب داکس
            </span>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="بستن منو"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick Filter Search */}
        <div className="p-3 border-b border-zinc-100 dark:border-zinc-900">
          <div className="relative">
            <Search className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={sidebarFilter}
              onChange={e => setSidebarFilter(e.target.value)}
              placeholder="جستجو و فیلتر سرفصل‌ها..."
              className="w-full rounded-md border border-zinc-200 bg-zinc-50 py-1.5 pr-8 pl-2.5 text-xs text-zinc-800 placeholder-zinc-400 focus:border-red-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            />
          </div>
        </div>

        {/* Content Scrolling Area */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {/* Quick Access Section (Highly helpful for Mobile) */}
          <div className="space-y-1">
            <span className="px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block mb-1">
              دسترسی سریع و ابزارها
            </span>
            <div className="space-y-0.5">
              {quickNav.map(item => {
                const Icon = item.icon;
                const isActive = currentSlug === item.slug;
                return (
                  <button
                    key={item.slug}
                    onClick={() => {
                      onNavigate(item.slug);
                      onClose();
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-right text-xs transition-colors ${
                      isActive
                        ? 'bg-red-50 font-bold text-red-600 dark:bg-red-950/40 dark:text-red-400'
                        : item.highlight
                        ? 'text-red-600 font-semibold hover:bg-red-50/50 dark:text-red-400 dark:hover:bg-red-950/30'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isActive || item.highlight ? 'text-red-600 dark:text-red-400' : 'text-zinc-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800/80 pt-4" />

          {/* Categorized Documentation Tree */}
          <div className="space-y-4">
            <span className="px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
              سرفصل‌های مستندات
            </span>

            {filteredTree.map(category => {
              const Icon = ICON_MAP[category.iconName] || BookOpen;
              const isCollapsed = collapsedCategories[category.key] && !sidebarFilter.trim();

              return (
                <div key={category.key} className="space-y-1">
                  {/* Category Header Button */}
                  <button
                    onClick={() => toggleCategory(category.key)}
                    className="flex w-full items-center justify-between px-2 py-1.5 text-xs font-bold tracking-wide text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      <span>{category.titleFa}</span>
                    </div>
                    {isCollapsed ? (
                      <ChevronLeft className="h-3.5 w-3.5 text-zinc-400" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
                    )}
                  </button>

                  {/* Sub-items */}
                  {!isCollapsed && (
                    <div className="mt-1 space-y-0.5 border-r border-zinc-200 pr-2 dark:border-zinc-800 mr-2">
                      {category.items.map(item => {
                        const isActive = currentSlug === item.slug;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              onNavigate(item.slug);
                              onClose();
                            }}
                            className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-right text-xs transition-colors ${
                              isActive
                                ? 'bg-red-50 font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-400'
                                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900/60 dark:hover:text-zinc-200'
                            }`}
                          >
                            <span className="truncate">{item.title}</span>
                            {item.badge && (
                              <span className="mr-1 text-[10px] text-zinc-400 font-mono">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info in drawer */}
        <div className="p-3 border-t border-zinc-100 dark:border-zinc-900 text-[11px] text-zinc-400 text-center">
          سیستم عامل یوتیوبرهای فارسی
        </div>
      </aside>
    </>
  );
};
