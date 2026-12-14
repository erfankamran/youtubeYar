import React, { useState, useEffect, useRef } from 'react';
import { DocArticle } from '../../types/docs';
import { CATEGORY_MAP, CONTENT_TYPE_LABELS } from '../../data/navigation';
import { 
  ChevronLeft, ExternalLink, Lightbulb, AlertTriangle, 
  ShieldAlert, Sparkles, ArrowRight, ArrowLeft, CheckCircle2,
  BookOpen
} from 'lucide-react';
import { InteractiveRetentionChart } from '../visuals/InteractiveRetentionChart';
import { InteractiveFunnelSimulator } from '../visuals/InteractiveFunnelSimulator';
import { InteractiveNicheMatrix } from '../visuals/InteractiveNicheMatrix';
import { AlgorithmPipelineDiagram } from '../visuals/AlgorithmPipelineDiagram';
import { StudioSettingsInspector } from '../visuals/StudioSettingsInspector';
import { PackagingComparisonLab } from '../visuals/PackagingComparisonLab';
import { AudioMasteringLab } from '../visuals/AudioMasteringLab';

interface ArticleViewProps {
  article: DocArticle;
  onNavigate: (slug: string) => void;
  prevDoc?: { title: string; slug: string };
  nextDoc?: { title: string; slug: string };
}

export const ArticleView: React.FC<ArticleViewProps> = ({
  article,
  onNavigate,
  prevDoc,
  nextDoc,
}) => {
  const categoryInfo = CATEGORY_MAP[article.category] || { titleFa: article.category };
  const typeInfo = CONTENT_TYPE_LABELS[article.type] || { labelFa: article.type, enName: article.type };

  const [scrollProgress, setScrollProgress] = useState(0);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const calculateProgress = () => {
      if (!articleRef.current) return;
      const element = articleRef.current;
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + window.scrollY;
      const elementHeight = element.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Scrollable distance within the article
      const totalDistance = elementHeight - (viewportHeight * 0.75);

      if (totalDistance <= 0) {
        setScrollProgress(100);
        return;
      }

      const scrolledFromTop = window.scrollY - elementTop + 100;
      const progress = Math.min(Math.max((scrolledFromTop / totalDistance) * 100, 0), 100);
      setScrollProgress(Math.round(progress));
    };

    window.addEventListener('scroll', calculateProgress, { passive: true });
    calculateProgress();

    return () => window.removeEventListener('scroll', calculateProgress);
  }, [article.id]);

  return (
    <article ref={articleRef} className="max-w-3xl min-w-0 flex-1 py-8 px-4 sm:px-8 relative">
      {/* Sticky Scroll Progress Bar at the top */}
      <div className="sticky top-16 z-30 -mx-4 sm:-mx-8 -mt-8 mb-6">
        <div className="h-1 w-full bg-zinc-200/60 dark:bg-zinc-800/60 overflow-hidden">
          <div
            className="h-full bg-red-600 dark:bg-red-500 transition-all duration-150 ease-out shadow-xs"
            style={{ width: `${scrollProgress}%` }}
            role="progressbar"
            aria-valuenow={scrollProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="پیشرفت مطالعه مقاله"
          />
        </div>

        {/* Sub-bar indicator showing progress percentage when scrolled down */}
        {scrollProgress > 8 && (
          <div className="flex items-center justify-between px-4 sm:px-8 py-1.5 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200/70 dark:border-zinc-800/70 text-xs transition-opacity duration-200 shadow-2xs">
            <div className="flex items-center gap-2 truncate">
              <BookOpen className="h-3.5 w-3.5 text-red-600 dark:text-red-400 shrink-0" />
              <span className="truncate font-semibold text-zinc-800 dark:text-zinc-200 text-[11px]">
                {article.title}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mr-2">
              <span className="tabular-nums font-bold text-red-600 dark:text-red-400">{scrollProgress}٪</span>
              <span>مطالعه شده</span>
            </div>
          </div>
        )}
      </div>

      {/* Breadcrumb & Type */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          مستندات
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-zinc-700 dark:text-zinc-300 font-medium">
          {categoryInfo.titleFa}
        </span>
        <span aria-hidden="true">/</span>
        <span className="text-zinc-900 dark:text-zinc-100">
          {article.title}
        </span>
      </div>

      {/* Main Title & Subtitle */}
      <div className="space-y-3 pb-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-medium text-red-600 dark:text-red-400">
            [{typeInfo.enName.toUpperCase()}]
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            سطح: {article.level === 'beginner' ? 'مقدماتی' : article.level === 'intermediate' ? 'متوسط' : 'پیشرفته'}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="text-base font-normal text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {article.subtitle}
          </p>
        )}

        {/* Clean Unboxed Metadata (Zero-Pill Rule) */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 pt-1">
          <span>آخرین به‌روزرسانی: {article.updatedAt}</span>
          {article.verifiedAt && (
            <>
              <span aria-hidden="true">·</span>
              <span>آخرین اعتبارسنجی: {article.verifiedAt}</span>
            </>
          )}
          {article.officialSource && (
            <>
              <span aria-hidden="true">·</span>
              <a
                href={article.officialSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-red-600 hover:underline dark:text-red-400"
              >
                <span>{article.officialSource.name}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </>
          )}
        </div>

        {/* Hero Image if present */}
        {article.heroImage && (
          <div className="pt-4 space-y-2">
            <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-xs">
              <img
                src={article.heroImage.url}
                alt={article.heroImage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[380px] object-cover object-center"
              />
            </div>
            {article.heroImage.caption && (
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center italic">
                {article.heroImage.caption}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Technical Metadata Code-like Block (If defined) */}
      {article.technicalMeta && (
        <div className="my-6 rounded-lg border border-zinc-200 bg-zinc-50/70 p-4 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right">
            {article.technicalMeta.typeLabel && (
              <div>
                <span className="text-zinc-400 dark:text-zinc-500 font-semibold block mb-0.5">TYPE</span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{article.technicalMeta.typeLabel}</span>
              </div>
            )}
            {article.technicalMeta.usedIn && (
              <div>
                <span className="text-zinc-400 dark:text-zinc-500 font-semibold block mb-0.5">USED_IN</span>
                <span className="text-zinc-800 dark:text-zinc-200">{article.technicalMeta.usedIn.join(' ، ')}</span>
              </div>
            )}
            {article.technicalMeta.relatedItems && (
              <div>
                <span className="text-zinc-400 dark:text-zinc-500 font-semibold block mb-0.5">RELATED</span>
                <span className="text-zinc-800 dark:text-zinc-200">{article.technicalMeta.relatedItems.join(' ، ')}</span>
              </div>
            )}
            {article.technicalMeta.nextAction && (
              <div>
                <span className="text-zinc-400 dark:text-zinc-500 font-semibold block mb-0.5">NEXT_ACTION</span>
                <span className="text-red-600 dark:text-red-400 font-medium">{article.technicalMeta.nextAction}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Persian Considerations Section (Special Differentiator) */}
      {article.persianConsiderations && (
        <div className="my-6 rounded-lg border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold text-sm mb-2">
            <Sparkles className="h-4 w-4" />
            <span>{article.persianConsiderations.title}</span>
          </div>
          <ul className="space-y-1.5 text-xs text-amber-900/90 dark:text-amber-200/90 leading-relaxed pr-4 list-disc">
            {article.persianConsiderations.points.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Content Sections */}
      <div className="space-y-10 my-8">
        {article.sections.map(section => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800/80 pb-2">
              {section.title}
            </h2>

            {section.content && (
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-line">
                {section.content}
              </p>
            )}

            {/* Section Specific Image */}
            {section.image && (
              <div className="my-4 space-y-1.5">
                <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-xs">
                  <img
                    src={section.image.url}
                    alt={section.image.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[340px] object-cover object-center"
                  />
                </div>
                {section.image.caption && (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center italic">
                    {section.image.caption}
                  </p>
                )}
              </div>
            )}

            {/* Bullet Points */}
            {section.bulletPoints && section.bulletPoints.length > 0 && (
              <ul className="space-y-2 pr-4 list-disc text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {section.bulletPoints.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}

            {/* Callouts */}
            {section.callout && (
              <div
                className={`rounded-lg border p-4 text-xs leading-relaxed ${
                  section.callout.type === 'tip'
                    ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/20 dark:text-emerald-200'
                    : section.callout.type === 'important'
                    ? 'border-blue-200 bg-blue-50/50 text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-200'
                    : section.callout.type === 'warning'
                    ? 'border-rose-200 bg-rose-50/50 text-rose-900 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-200'
                    : 'border-violet-200 bg-violet-50/50 text-violet-900 dark:border-violet-900/40 dark:bg-violet-950/20 dark:text-violet-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold mb-1">
                  {section.callout.type === 'tip' && <Lightbulb className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
                  {section.callout.type === 'important' && <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />}
                  {section.callout.type === 'warning' && <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400" />}
                  {section.callout.type === 'strategy' && <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />}
                  <span>
                    {section.callout.title || (
                      section.callout.type === 'tip' ? 'نکته کاربردی' :
                      section.callout.type === 'important' ? 'مهم' :
                      section.callout.type === 'warning' ? 'هشدار' : 'استراتژی پیشرفته'
                    )}
                  </span>
                </div>
                <p>{section.callout.text}</p>
              </div>
            )}

            {/* Responsive Table */}
            {section.table && (
              <div className="overflow-x-auto my-4 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-right text-xs">
                  <thead className="bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      {section.table.headers.map((h, i) => (
                        <th key={i} className="py-2.5 px-3 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="py-2 px-3 text-zinc-700 dark:text-zinc-300 align-top whitespace-pre-line">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Domain-Specific Interactive Visual Labs & Charts */}
      {(article.id === 'retention-engineering' || article.id === 'retention-metric') && (
        <InteractiveRetentionChart />
      )}

      {(article.id === 'analytics-overview' || article.id === 'ctr-metric') && (
        <InteractiveFunnelSimulator />
      )}

      {article.id === 'niche-selection' && (
        <InteractiveNicheMatrix />
      )}

      {article.id === 'algorithm-mental-model' && (
        <AlgorithmPipelineDiagram />
      )}

      {(article.id === 'packaging-strategy' || article.id === 'thumbnail-design' || article.id === 'title-crafting') && (
        <PackagingComparisonLab />
      )}

      {(article.id === 'first-channel' || article.id === 'publishing-workflow' || article.id === 'ypp-requirements') && (
        <StudioSettingsInspector />
      )}

      {(article.id === 'getting-started' || article.id === 'first-video' || article.id === 'editing-workflow') && (
        <AudioMasteringLab />
      )}

      {/* Related Pages */}
      {article.relatedPages && article.relatedPages.length > 0 && (
        <div className="my-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
            مستندات و راهنماهای مرتبط
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {article.relatedPages.map((rel, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(rel.slug)}
                className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 hover:border-zinc-300 bg-white hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 text-right transition-colors"
              >
                <div>
                  <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100 block">
                    {rel.title}
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {CONTENT_TYPE_LABELS[rel.type]?.labelFa || rel.type}
                  </span>
                </div>
                <ChevronLeft className="h-4 w-4 text-zinc-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Previous / Next Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-zinc-800 mt-10">
        {prevDoc ? (
          <button
            onClick={() => onNavigate(prevDoc.slug)}
            className="flex items-center gap-2 text-right group max-w-[45%]"
          >
            <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors" />
            <div>
              <span className="text-[11px] text-zinc-400 block">مستند قبلی</span>
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-red-600 dark:group-hover:text-red-400 truncate block">
                {prevDoc.title}
              </span>
            </div>
          </button>
        ) : <div />}

        {nextDoc && (
          <button
            onClick={() => onNavigate(nextDoc.slug)}
            className="flex items-center gap-2 text-left group max-w-[45%]"
          >
            <div>
              <span className="text-[11px] text-zinc-400 block">مستند بعدی</span>
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 group-hover:text-red-600 dark:group-hover:text-red-400 truncate block">
                {nextDoc.title}
              </span>
            </div>
            <ArrowLeft className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors" />
          </button>
        )}
      </div>
    </article>
  );
};
