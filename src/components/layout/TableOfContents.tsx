import React, { useState, useEffect } from 'react';
import { SectionBlock } from '../../types/docs';
import { Share2, Check, ExternalLink } from 'lucide-react';

interface TableOfContentsProps {
  sections: SectionBlock[];
  activeSectionId?: string;
  onSectionClick: (id: string) => void;
  officialUrl?: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  sections,
  activeSectionId,
  onSectionClick,
  officialUrl,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="hidden xl:block w-64 shrink-0 pl-4 py-8">
      <div className="sticky top-24 space-y-6">
        <div>
          <h4 className="text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
            در این صفحه
          </h4>
          <nav className="mt-3 space-y-1 border-r border-zinc-200 dark:border-zinc-800 pr-3 mr-1 text-xs">
            {sections.map(section => {
              const isActive = activeSectionId === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => onSectionClick(section.id)}
                  className={`block w-full text-right py-1 transition-colors ${
                    isActive
                      ? 'font-medium text-red-600 dark:text-red-400'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {section.title}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Tools */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5" />}
            <span>{copied ? 'لینک کپی شد' : 'اشتراک‌گذاری لینک'}</span>
          </button>

          {officialUrl && (
            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>مستند رسمی گوگل/یوتیوب</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
