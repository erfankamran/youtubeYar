import React, { useState } from 'react';
import { TEMPLATES_DATA } from '../../data/templates';
import { FileText, Copy, Check } from 'lucide-react';

export const TemplatesView: React.FC = () => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(TEMPLATES_DATA[0].id);
  const currentTemplate = TEMPLATES_DATA.find(t => t.id === selectedTemplateId) || TEMPLATES_DATA[0];

  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentTemplate.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <FileText className="h-4 w-4" />
          <span>قالب‌های آماده تولید و نگارش (Creator Templates)</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          قالب‌های عملیاتی کپی‌کردنی
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          اسناد بریف ویدیو، سناریونویسی محاوره‌ای، متن درخواست اسپانسر و کالبدشکافی ویدیو برای استفاده در ابزارهایی مانند Notion یا Obsidian.
        </p>
      </div>

      {/* Template Selector Tabs */}
      <div className="flex flex-wrap gap-2 pb-4 mb-6 border-b border-zinc-200 dark:border-zinc-800">
        {TEMPLATES_DATA.map(tpl => (
          <button
            key={tpl.id}
            onClick={() => {
              setSelectedTemplateId(tpl.id);
              setCopied(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedTemplateId === tpl.id
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            {tpl.title.split('(')[0].trim()}
          </button>
        ))}
      </div>

      {/* Active Template Card */}
      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden shadow-xs">
        <div className="flex flex-wrap items-center justify-between p-4 bg-zinc-50 border-b border-zinc-200 dark:bg-zinc-900/80 dark:border-zinc-800 gap-3">
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
              {currentTemplate.title}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {currentTemplate.description}
            </p>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'متن قالب کپی شد!' : 'کپی کل متن قالب'}</span>
          </button>
        </div>

        {/* Content Viewer (Markdown / Text) */}
        <div className="p-5 font-mono text-xs text-zinc-800 dark:text-zinc-200 bg-zinc-50/40 dark:bg-zinc-950/60 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-[600px] overflow-y-auto">
          {currentTemplate.content}
        </div>
      </div>
    </div>
  );
};
