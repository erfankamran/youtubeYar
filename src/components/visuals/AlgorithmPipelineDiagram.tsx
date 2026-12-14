import React, { useState } from 'react';
import { Cpu, Filter, Layers, CheckCircle2, Sparkles, ArrowLeft, ArrowDown } from 'lucide-react';

interface PipelineStage {
  id: string;
  stageNumber: string;
  nameFa: string;
  nameEn: string;
  inputCount: string;
  outputCount: string;
  signals: string[];
  creatorImplication: string;
}

export const AlgorithmPipelineDiagram: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('candidate');

  const stages: PipelineStage[] = [
    {
      id: 'candidate',
      stageNumber: 'فاز اول',
      nameFa: 'تولید نامزدها (Candidate Generation)',
      nameEn: 'Deep Candidate Generation Network',
      inputCount: 'میلیون‌ها ویدیو در کل یوتیوب',
      outputCount: 'صدها ویدیوی محتمل',
      signals: [
        'تاریخچه ویدیوهای قبلاً تماشاشده توسط کاربر',
        'موضوعات و نیچ‌های مشترک (Collaborative Filtering)',
        'جستجوهای اخیر و زمان سپری‌شده از آخرین تماشا',
      ],
      creatorImplication: 'اگر نیچ و هویت موضوعی کانال شما پراکنده و آشفته باشد، شبکه عصبی فاز اول نمی‌تواند ویدیوی شما را برای هیچ جامعه مخاطبی کاندید کند.',
    },
    {
      id: 'ranking',
      stageNumber: 'فاز دوم',
      nameFa: 'امتیازدهی و رتبه‌بندی عمیق (Scoring & Ranking)',
      nameEn: 'Deep Ranking Neural Network',
      inputCount: 'صدها ویدیوی منتخب مرحله قبل',
      outputCount: 'ده‌ها ویدیوی با بالاترین امتیاز',
      signals: [
        'احتمال کلیک بر اساس هماهنگی تامبنیل با سابقه سلیقه کاربر',
        'پیش‌بینی مدت زمان تماشا (Expected Watch Time)',
        'سیگنال‌های رضایت: لایک، اشتراک‌گذاری، پاسخ به نظرسنجی رضایت',
      ],
      creatorImplication: 'اینجا جایی است که زوج عنوان+تامبنیل (CTR) و ریتم سناریو (Retention) برنده را تعیین می‌کنند؛ یوتیوب ویدیوها را بر اساس ضرب احتمال کلیک در مدت تماشا رتبه‌بندی می‌کند.',
    },
    {
      id: 'reranking',
      stageNumber: 'فاز سوم',
      nameFa: 'فیلتر تنوع و بررسی نهایی (Re-ranking & Diversity)',
      nameEn: 'Post-Processing & Diversity Filter',
      inputCount: 'ده‌ها ویدیوی رتبه‌بندی‌شده',
      outputCount: 'ویدیوهای نمایش داده‌شده در صفحه خانگی',
      signals: [
        'جلوگیری از خستگی کاربر با محدود کردن ویدیوهای متوالی از یک کانال یکتا',
        'فیلتر خط‌مشی‌های ایمنی، اخبار زرد و کپی‌رایت',
        'تزریق درصد مشخصی از ویدیوهای کانال‌های نوپا جهت سنجش اولیه (Exploration)',
      ],
      creatorImplication: 'یوتیوب همیشه سهمی از صفحه اصلی را برای تست کانال‌های کوچک باز می‌گذارد. اگر ویدیوی شما در این تست اولیه واکنش خوب نگیرد، به فاز بعدی نمی‌رسد.',
    },
  ];

  const currentStage = stages.find(s => s.id === activeStageId) || stages[0];

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              معماری مهندسی شبکه عصبی یوتیوب (The Recommendation Funnel)
            </h3>
            <span className="text-[11px] text-zinc-400">
              برگرفته از مقاله رسمی مهندسان گوگل (Covington et al., Google Research)
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          NEURAL_PIPELINE
        </span>
      </div>

      {/* Visual Pipeline Flow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {stages.map((stage, idx) => {
          const isActive = activeStageId === stage.id;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={`p-4 rounded-xl border text-right transition-all flex flex-col justify-between space-y-3 ${
                isActive
                  ? 'border-red-500 bg-red-50/40 dark:border-red-600 dark:bg-red-950/30 shadow-xs ring-1 ring-red-500/20'
                  : 'border-zinc-200 bg-zinc-50/50 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:bg-zinc-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-red-600 dark:text-red-400' : 'text-zinc-400'}`}>
                    {stage.stageNumber}
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    {idx === 0 ? 'ورودی اولیه' : idx === 1 ? 'موتور اصلی' : 'فیلتر نهایی'}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
                  {stage.nameFa}
                </h4>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono block mt-0.5">
                  {stage.nameEn}
                </span>
              </div>

              <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-800 text-[11px] space-y-1">
                <div className="flex justify-between text-zinc-500">
                  <span>حجم ورودی:</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{stage.inputCount}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>خروجی مرحله:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">{stage.outputCount}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Detail Card */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">
          <Filter className="h-4 w-4 text-red-600" />
          <span>سیگنال‌های کلیدی در {currentStage.nameFa}:</span>
        </div>

        <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300 pr-4 list-disc">
          {currentStage.signals.map((sig, sIdx) => (
            <li key={sIdx}>{sig}</li>
          ))}
        </ul>

        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-red-200 dark:border-red-900/40 text-xs space-y-1">
          <span className="font-bold text-red-700 dark:text-red-400 block">
            نتیجه عملی برای کانال شما:
          </span>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {currentStage.creatorImplication}
          </p>
        </div>
      </div>
    </div>
  );
};
