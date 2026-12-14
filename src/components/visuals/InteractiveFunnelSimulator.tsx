import React, { useState } from 'react';
import { Sliders, Eye, MousePointerClick, Clock, UserPlus, DollarSign, ArrowDown, Sparkles } from 'lucide-react';

export const InteractiveFunnelSimulator: React.FC = () => {
  const [impressions, setImpressions] = useState<number>(50000);
  const [ctr, setCtr] = useState<number>(5.5);
  const [retentionPct, setRetentionPct] = useState<number>(45);
  const [rpm, setRpm] = useState<number>(3.5);

  // Calculations
  const views = Math.round((impressions * (ctr / 100)));
  const videoLengthMin = 10;
  const avdMin = (videoLengthMin * (retentionPct / 100));
  const totalWatchHours = Math.round((views * avdMin) / 60);
  const subConversionRate = 0.018; // ~1.8% of viewers subscribe
  const newSubs = Math.round(views * subConversionRate);
  const estimatedRevenue = ((views / 1000) * rpm).toFixed(2);

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Sliders className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              شبیه‌ساز قیف تبدیل و اقتصاد ویدیو (Creator Conversion Funnel)
            </h3>
            <span className="text-[11px] text-zinc-400">
              اهرم‌های CTR و واچ‌تایم را تغییر دهید تا اثر تصاعدی آن را بر جذب سابسکرایبر و درآمد دلاری ببینید
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          FUNNEL_SIMULATOR
        </span>
      </div>

      {/* Interactive Controls (Sliders) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
        {/* Impressions Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">دفعات نمایش (Impressions):</span>
            <span className="font-mono font-bold text-red-600 dark:text-red-400">{impressions.toLocaleString('fa-IR')}</span>
          </div>
          <input
            type="range"
            min="5000"
            max="250000"
            step="5000"
            value={impressions}
            onChange={e => setImpressions(Number(e.target.value))}
            className="w-full accent-red-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-400">
            <span>۵ هزار</span>
            <span>۲۵۰ هزار</span>
          </div>
        </div>

        {/* CTR Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">نسبت کلیک (CTR):</span>
            <span className="font-mono font-bold text-red-600 dark:text-red-400">{ctr}٪</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="14.0"
            step="0.5"
            value={ctr}
            onChange={e => setCtr(Number(e.target.value))}
            className="w-full accent-red-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-400">
            <span>۱٪ (ضعیف)</span>
            <span>۱۴٪ (وایرال)</span>
          </div>
        </div>

        {/* Retention Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">درصد نگه‌داشت (Retention):</span>
            <span className="font-mono font-bold text-red-600 dark:text-red-400">{retentionPct}٪</span>
          </div>
          <input
            type="range"
            min="15"
            max="75"
            step="5"
            value={retentionPct}
            onChange={e => setRetentionPct(Number(e.target.value))}
            className="w-full accent-red-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-400">
            <span>۱۵٪ (افت سریع)</span>
            <span>۷۵٪ (شاهکار)</span>
          </div>
        </div>
      </div>

      {/* Visual Funnel Representation */}
      <div className="space-y-2">
        {/* Tier 1: Impressions */}
        <div className="p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-zinc-400" />
            <span className="font-medium">۱. نمایش در صفحه اصلی و سرچ (Impressions)</span>
          </div>
          <span className="font-mono font-bold text-zinc-900 dark:text-white text-sm">
            {impressions.toLocaleString('fa-IR')}
          </span>
        </div>

        <div className="flex justify-center text-zinc-300 dark:text-zinc-700">
          <ArrowDown className="h-4 w-4" />
        </div>

        {/* Tier 2: Views (after CTR filter) */}
        <div className="p-3 rounded-lg bg-red-50/60 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <MousePointerClick className="h-4 w-4 text-red-600 dark:text-red-400" />
            <span className="font-medium text-red-950 dark:text-red-200">
              ۲. کلیک و ورود به ویدیو (Views حاصل از CTR {ctr}٪)
            </span>
          </div>
          <span className="font-mono font-bold text-red-600 dark:text-red-400 text-sm">
            {views.toLocaleString('fa-IR')} بازدید
          </span>
        </div>

        <div className="flex justify-center text-zinc-300 dark:text-zinc-700">
          <ArrowDown className="h-4 w-4" />
        </div>

        {/* Tier 3: Watch Time */}
        <div className="p-3 rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="font-medium text-blue-950 dark:text-blue-200">
              ۳. مجموع زمان تماشا (Watch Time با میانگین {avdMin.toFixed(1)} دقیقه)
            </span>
          </div>
          <span className="font-mono font-bold text-blue-600 dark:text-blue-400 text-sm">
            {totalWatchHours.toLocaleString('fa-IR')} ساعت
          </span>
        </div>

        <div className="flex justify-center text-zinc-300 dark:text-zinc-700">
          <ArrowDown className="h-4 w-4" />
        </div>

        {/* Tier 4: Bottom-line conversions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="font-medium text-emerald-950 dark:text-emerald-200">مشترکان جدید تخمینی</span>
            </div>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-base">
              +{newSubs.toLocaleString('fa-IR')}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="font-medium text-emerald-950 dark:text-emerald-200">درآمد تخمینی ادسنس</span>
            </div>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-base">
              ${estimatedRevenue}
            </span>
          </div>
        </div>
      </div>

      {/* Educational Insight */}
      <div className="p-3 bg-zinc-50 dark:bg-zinc-950/40 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2 leading-relaxed">
        <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
        <span>
          <strong>نکته ریاضی حیاتی:</strong> افزایش نسبت کلیک (CTR) از ۳٪ به ۶٪ بدون حتی ۱ ساعت صرف زمان بیشتر برای فیلم‌برداری، بازدهی ویدیوی شما را دقیقاً ۲ برابر می‌کند! به همین دلیل بسته‌بندی ۵۰٪ موفقیت تجاری در یوتیوب است.
        </span>
      </div>
    </div>
  );
};
