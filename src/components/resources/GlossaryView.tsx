import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { BookOpen, Search } from 'lucide-react';

interface GlossaryViewProps {
  onNavigate: (slug: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'متریک‌ها', 'ترافیک', 'درآمد', 'مخاطب', 'حقوقی', 'سیاست‌ها'];

  const filteredTerms = GLOSSARY_TERMS.filter(term => {
    const matchesSearch = 
      term.termFa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.termEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (term.acronym && term.acronym.toLowerCase().includes(searchTerm.toLowerCase())) ||
      term.definition.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <BookOpen className="h-4 w-4" />
          <span>واژه‌نامه اصطلاحات یوتیوب (Creator Glossary)</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          فرهنگ اصطلاحات تخصصی و مفاهیم آماری
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          تعاریف دقیق فارسی، کاربردها و اهمیت استراتژیک واژگان انگلیسی پلتفرم برای تولیدکنندگان محتوا.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="جستجوی واژه فارسی یا انگلیسی (مثلا: CTR, واچ‌تایم، Reused Content)..."
            className="w-full rounded-xl border border-zinc-200 bg-white py-2 pr-9 pl-4 text-xs text-zinc-900 placeholder-zinc-400 focus:border-red-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 shadow-xs"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
              }`}
            >
              {cat === 'all' ? 'همه دسته‌ها' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Terms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTerms.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-3"
          >
            <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2">
              <div>
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  {item.termFa}
                </h3>
                <div className="flex items-center gap-2 mt-0.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold">{item.termEn}</span>
                  {item.acronym && (
                    <span className="text-red-600 dark:text-red-400 font-bold">({item.acronym})</span>
                  )}
                </div>
              </div>
              <span className="text-[10px] text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                {item.category}
              </span>
            </div>

            <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {item.definition}
            </p>

            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/60 p-2.5 text-[11px] space-y-1">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300 block">
                چرا برای کانال شما مهم است؟
              </span>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {item.whyItMatters}
              </p>
            </div>

            {item.relatedTerms && item.relatedTerms.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-zinc-400">
                <span>مرتبط:</span>
                {item.relatedTerms.map((rel, rIdx) => (
                  <span key={rIdx} className="font-mono text-zinc-600 dark:text-zinc-300">
                    {rel}{rIdx < item.relatedTerms.length - 1 ? '،' : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="text-center py-12 text-xs text-zinc-500">
          اصطلاحی با این مشخصات یافت نشد.
        </div>
      )}
    </div>
  );
};
