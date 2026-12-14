import React, { useState } from 'react';
import { ROADMAPS } from '../../data/roadmaps';
import { Milestone, Clock, AlertOctagon, CheckCircle2, BookOpen } from 'lucide-react';

interface RoadmapsViewProps {
  onNavigate: (slug: string) => void;
}

export const RoadmapsView: React.FC<RoadmapsViewProps> = ({ onNavigate }) => {
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string>(ROADMAPS[0].id);
  const currentRoadmap = ROADMAPS.find(r => r.id === selectedRoadmapId) || ROADMAPS[0];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <Milestone className="h-4 w-4" />
          <span>مسیرهای رشد استاندارد (Creator Roadmaps)</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          نقشه‌های راه عملیاتی مرحله‌به‌مرحله
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          راهنمای پیشرفت گام‌به‌گام از نقطه صفر تا ساخت کانال، مانیتایز و تبدیل شدن به رسانه مستقل.
        </p>
      </div>

      {/* Roadmap Tabs */}
      <div className="flex flex-wrap gap-2 pb-4 mb-8 border-b border-zinc-200 dark:border-zinc-800">
        {ROADMAPS.map(rm => (
          <button
            key={rm.id}
            onClick={() => setSelectedRoadmapId(rm.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              selectedRoadmapId === rm.id
                ? 'bg-red-600 text-white shadow-xs'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            {rm.title}
          </button>
        ))}
      </div>

      {/* Active Roadmap Meta Card */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 mb-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-zinc-500 dark:text-zinc-400">
            <strong>مخاطب هدف این نقشه راه: </strong> {currentRoadmap.targetAudience}
          </span>
          <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300 font-mono text-xs">
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            <span>زمان تخمینی: {currentRoadmap.estimatedTimeline}</span>
          </div>
        </div>
        <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
          {currentRoadmap.summary}
        </p>
      </div>

      {/* Step Sequence */}
      <div className="space-y-6 relative before:absolute before:top-4 before:bottom-4 before:right-4 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800">
        {currentRoadmap.steps.map((step, idx) => (
          <div key={idx} className="relative pr-10">
            {/* Step Marker */}
            <div className="absolute right-1.5 top-1.5 -translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white text-xs font-bold">
              {idx + 1}
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                {step.title}
              </h3>

              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                هدف کلیدی: {step.objective}
              </p>

              {/* Actions */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider block">
                  اقدامات اجرایی:
                </span>
                <ul className="text-xs text-zinc-700 dark:text-zinc-300 space-y-1 pr-4 list-disc">
                  {step.actions.map((act, aIdx) => (
                    <li key={aIdx}>{act}</li>
                  ))}
                </ul>
              </div>

              {/* Milestones & Pitfalls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-semibold text-[11px]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>مایل‌استون اثبات موفقیت:</span>
                  </div>
                  {step.milestones.map((m, mIdx) => (
                    <p key={mIdx} className="text-emerald-950 dark:text-emerald-200 text-[11px] leading-relaxed">
                      {m}
                    </p>
                  ))}
                </div>

                <div className="rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/30 p-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-rose-800 dark:text-rose-300 font-semibold text-[11px]">
                    <AlertOctagon className="h-3.5 w-3.5" />
                    <span>دام خطرناک این مرحله:</span>
                  </div>
                  {step.pitfalls.map((p, pIdx) => (
                    <p key={pIdx} className="text-rose-950 dark:text-rose-200 text-[11px] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              {/* Link to doc */}
              {step.docLink && (
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
                  <button
                    onClick={() => onNavigate(step.docLink!.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>مطالعه مستند مرتبط: {step.docLink.title}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
