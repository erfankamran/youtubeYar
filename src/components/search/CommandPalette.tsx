import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronLeft, ArrowRight, CornerDownLeft } from 'lucide-react';
import { ARTICLES_DATABASE } from '../../data/docsContent';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { TEMPLATES_DATA } from '../../data/templates';
import { ROADMAPS } from '../../data/roadmaps';
import { DECISION_TREES } from '../../data/decisionTrees';
import { CONTENT_TYPE_LABELS, CATEGORY_MAP } from '../../data/navigation';
import { ContentType } from '../../types/docs';

interface SearchResult {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  type: ContentType;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Compile search pool
  const allResults: SearchResult[] = [
    // Articles
    ...Object.values(ARTICLES_DATABASE).map(art => ({
      id: art.id,
      slug: art.slug,
      title: art.title,
      subtitle: art.description,
      category: CATEGORY_MAP[art.category]?.titleFa || art.category,
      type: art.type,
    })),
    // Roadmaps
    ...ROADMAPS.map(rm => ({
      id: rm.id,
      slug: 'docs/resources/roadmaps',
      title: rm.title,
      subtitle: rm.summary,
      category: 'ابزارها و منابع',
      type: 'playbook' as ContentType,
    })),
    // Templates
    ...TEMPLATES_DATA.map(tp => ({
      id: tp.id,
      slug: 'docs/resources/templates',
      title: tp.title,
      subtitle: tp.description,
      category: 'ابزارها و منابع',
      type: 'template' as ContentType,
    })),
    // Decision Trees
    ...DECISION_TREES.map(dt => ({
      id: dt.id,
      slug: 'docs/resources/decision-trees',
      title: dt.title,
      subtitle: dt.description,
      category: 'ابزارها و منابع',
      type: 'workflow' as ContentType,
    })),
    // Glossary
    ...GLOSSARY_TERMS.map(gl => ({
      id: `gl-${gl.termEn}`,
      slug: 'docs/reference/glossary',
      title: `${gl.termFa} (${gl.termEn})`,
      subtitle: gl.definition,
      category: 'مرجع مفاهیم',
      type: 'glossary' as ContentType,
    })),
  ];

  const filteredResults = query.trim()
    ? allResults.filter(r =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.subtitle?.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 10)
    : allResults.slice(0, 7);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // will be triggered by app
      }
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredResults.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredResults.length) % filteredResults.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          onNavigate(filteredResults[selectedIndex].slug);
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex, onClose, onNavigate]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-zinc-950/60 backdrop-blur-xs">
      <div 
        className="w-full max-w-xl rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="چه چیزی می‌خواهید یاد بگیرید یا حل کنید؟ (CTR، تامبنیل، افت ویو...)"
            className="flex-1 bg-transparent text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none dark:text-zinc-100"
          />
          <button
            onClick={onClose}
            className="rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredResults.length > 0 ? (
            filteredResults.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              const typeLabel = CONTENT_TYPE_LABELS[item.type]?.labelFa || item.type;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  onClick={() => {
                    onNavigate(item.slug);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-right flex items-center justify-between p-2.5 rounded-lg text-xs transition-colors ${
                    isSelected
                      ? 'bg-red-50 text-red-950 dark:bg-red-950/40 dark:text-red-100'
                      : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="space-y-0.5 truncate flex-1 pl-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold truncate">{item.title}</span>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        [{typeLabel}]
                      </span>
                    </div>
                    {item.subtitle && (
                      <p className="text-[11px] text-zinc-400 truncate">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  <CornerDownLeft className={`h-3 w-3 ${isSelected ? 'opacity-100 text-red-600 dark:text-red-400' : 'opacity-0'}`} />
                </button>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-zinc-400">
              موردی مطابق با جستجوی شما یافت نشد.
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-2 text-[10px] text-zinc-400 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div className="flex items-center gap-2">
            <span>↑↓ برای جابجایی</span>
            <span>·</span>
            <span>Enter برای انتخاب</span>
            <span>·</span>
            <span>ESC برای بستن</span>
          </div>
          <span className="font-mono">YouTube Docs Search</span>
        </div>
      </div>
    </div>
  );
};
