import React, { useState } from 'react';
import { Columns, CheckCircle2, XCircle, MousePointerClick, Sparkles, HelpCircle } from 'lucide-react';
import { ytPackagingAbSplit } from '../../assets/images';

export const PackagingComparisonLab: React.FC = () => {
  const [selectedSide, setSelectedSide] = useState<'both' | 'weak' | 'winning'>('both');

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Columns className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              کالبدشکافی تطبیقی بسته‌بندی (A/B Packaging Comparison Lab)
            </h3>
            <span className="text-[11px] text-zinc-400">
              مقایسه رو در روی بسته‌بندی ناموفق در برابر بسته‌بندی پیروز و دلیل اختلاف ۴ برابری در نرخ کلیک (CTR)
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          PACKAGING_AB_LAB
        </span>
      </div>

      {/* Main Image Asset */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 relative aspect-16/9 max-h-[340px]">
        <img
          src={ytPackagingAbSplit}
          alt="مقایسه A/B بسته‌بندی تامبنیل"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent flex items-end justify-between p-4">
          <span className="text-xs font-mono text-rose-400 flex items-center gap-1 font-bold">
            <XCircle className="h-4 w-4" /> سمت چپ: اشتباهات مهلک (CTR: ۲.۱٪)
          </span>
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
            <CheckCircle2 className="h-4 w-4" /> سمت راست: اجرای استاندارد (CTR: ۹.۴٪)
          </span>
        </div>
      </div>

      {/* Side-by-Side Analysis Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Weak Packaging */}
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/40 dark:bg-rose-950/20 p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-rose-200 dark:border-rose-900/60 pb-2">
            <span className="font-bold text-rose-950 dark:text-rose-200 flex items-center gap-1.5">
              <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              <span>کالبدشکافی بسته‌بندی ضعیف (شایع در یوتیوب فارسی)</span>
            </span>
            <span className="font-mono font-bold text-rose-600 dark:text-rose-400">CTR: ۲.۱٪</span>
          </div>

          <div className="space-y-2 text-rose-900/90 dark:text-rose-200/90 text-[11px] leading-relaxed">
            <p><strong>عنوان ویدیو:</strong> «آموزش کامل صفر تا صد خرید بهترین لپ‌تاپ‌های موجود در بازار سال ۲۰۲۶»</p>
            <p><strong>متن روی تامبنیل:</strong> «بهترین لپ‌تاپ‌های سال ۲۰۲۶ کدامند؟» (تکرار عین کلمات عنوان!)</p>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-rose-200 dark:border-rose-900/40 text-[11px]">
            <span className="font-bold text-rose-950 dark:text-rose-300 block">علل شکست:</span>
            <ul className="list-disc pr-4 space-y-1 text-rose-900/80 dark:text-rose-300/80">
              <li>شلوغی بصری با بیش از ۵ عکس لپ‌تاپ ریز در یک کادر.</li>
              <li>فونت فارسی نازک که در صفحه کوچک موبایل اصلاً خوانده نمی‌شود.</li>
              <li>قرار گرفتن متن در گوشه پایین سمت راست و پنهان شدن زیر تایم‌استمپ یوتیوب.</li>
              <li>عدم ایجاد هیچ‌گونه حس کنجکاوی یا شکاف اطلاعاتی (Curiosity Gap).</li>
            </ul>
          </div>
        </div>

        {/* Right: Winning Packaging */}
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-900/60 pb-2">
            <span className="font-bold text-emerald-950 dark:text-emerald-200 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>کالبدشکافی بسته‌بندی پیروز (استاندارد برتر)</span>
            </span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">CTR: ۹.۴٪</span>
          </div>

          <div className="space-y-2 text-emerald-900/90 dark:text-emerald-200/90 text-[11px] leading-relaxed">
            <p><strong>عنوان ویدیو:</strong> «اشتباهی که ۹۰٪ افراد هنگام خرید لپ‌تاپ انجام می‌دهند»</p>
            <p><strong>متن روی تامبنیل:</strong> «این رو نخر!» با یک علامت ضربدر قرمز پررنگ روی یک مدل محبوب.</p>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-emerald-200 dark:border-emerald-900/40 text-[11px]">
            <span className="font-bold text-emerald-950 dark:text-emerald-300 block">دلایل موفقیت:</span>
            <ul className="list-disc pr-4 space-y-1 text-emerald-900/80 dark:text-emerald-300/80">
              <li>مکمل بودن عنوان و تصویر: تصویر سوال ایجاد می‌کند و عنوان وعده پاسخ می‌دهد.</li>
              <li>فقط ۲ کلمه متن ضخیم بولد با کنتراست شدید (متن زرد/سفید روی پس‌زمینه تیره).</li>
              <li>سوژه اصلی با چهره متعجب و متمرکز که جهت نگاهش به سمت عنوان است.</li>
              <li>رعایت کامل ناحیه امن (Safe Area) بدون تداخل با برچسب زمان ویدیو.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
