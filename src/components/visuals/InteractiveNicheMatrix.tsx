import React, { useState } from 'react';
import { Target, Compass, Sparkles, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

interface NicheItem {
  id: string;
  name: string;
  x: number; // Competition (0 = very low, 100 = very high)
  y: number; // Demand (0 = very low, 100 = very high)
  cpm: string;
  sponsorPotential: 'خیلی بالا' | 'بالا' | 'متوسط' | 'پایین';
  recommendation: string;
  audienceType: string;
}

export const InteractiveNicheMatrix: React.FC = () => {
  const [selectedNicheId, setSelectedNicheId] = useState<string>('ai');

  const niches: NicheItem[] = [
    {
      id: 'ai',
      name: 'هوش مصنوعی و ابزارهای کاربردی',
      x: 35, // Competition
      y: 85, // Demand
      cpm: '$۴ الی $۱۲',
      sponsorPotential: 'خیلی بالا',
      recommendation: 'فرصت طلایی رشد؛ تقاضای تشنه با کمبود محتوای آزمایشی و کاربردی عمیق در زبان فارسی.',
      audienceType: 'متخصصان، دانشجویان و علاقه‌مندان کسب درآمد دلاری',
    },
    {
      id: 'history',
      name: 'داستان‌های تاریخی و مستند',
      x: 30,
      y: 78,
      cpm: '$۳ الی $۷',
      sponsorPotential: 'متوسط',
      recommendation: 'اقیانوس آبی تماشا؛ بالاترین میانگین زمان تماشا (Watch Time) و استقبال فوق‌العاده از سوی ایرانیان خارج از کشور.',
      audienceType: 'مخاطبان فرهیخته داخل و دیاسپورا با ریتنشن بالا',
    },
    {
      id: 'finance',
      name: 'امور مالی، کریپتو و بیزنس',
      x: 65,
      y: 75,
      cpm: '$۶ الی $۱۸',
      sponsorPotential: 'خیلی بالا',
      recommendation: 'بالاترین CPM پلتفرم؛ نیازمند اثبات اعتبار و دوری کامل از پیش‌بینی‌های هیجانی و مشکوک.',
      audienceType: 'سرمایه‌گذاران و فعالان اقتصادی با قدرت خرید بالا',
    },
    {
      id: 'tech_reviews',
      name: 'بررسی گوشی و سخت‌افزار',
      x: 85,
      y: 90,
      cpm: '$۴ الی $۸',
      sponsorPotential: 'خیلی بالا',
      recommendation: 'میدان سرخ رقابت؛ ورود بدون زاویه دید متمایز (Contrarian Angle) یا شوخ‌طبعی شخصی بسیار دشوار است.',
      audienceType: 'خریداران عام و خوره تکنولوژی',
    },
    {
      id: 'programming',
      name: 'برنامه‌نویسی و مهندسی نرم‌افزار',
      x: 40,
      y: 60,
      cpm: '$۵ الی $۱۰',
      sponsorPotential: 'بالا',
      recommendation: 'پایداری چندساله (Evergreen) با وابستگی شدید به سرچ؛ تبدیل مخاطب به فروش دوره‌های تخصصی بسیار بالا است.',
      audienceType: 'توسعه‌دهندگان و فریلنسرها',
    },
    {
      id: 'gaming',
      name: 'گیمینگ و استریم عمومی',
      x: 95,
      y: 80,
      cpm: '$۱ الی $۲.۵',
      sponsorPotential: 'پایین',
      recommendation: 'فوق‌العاده اشباع با کمترین نرخ پرداخت CPM؛ موفقیت صرفاً وابسته به کاریزما و طنز فردی است.',
      audienceType: 'نوجوانان با زمان زیاد و توان مالی پایین',
    },
    {
      id: 'personal_growth',
      name: 'توسعه فردی، کتاب و بهره‌وری',
      x: 55,
      y: 65,
      cpm: '$۳ الی $۵',
      sponsorPotential: 'بالا',
      recommendation: 'جذابیت بالا در قالب خلاصه‌کتاب‌های تصویری و آموزش عادت‌سازی با مثال‌های زندگی ملموس.',
      audienceType: 'جویندگان رشد شغلی و سلامت ذهن',
    },
  ];

  const selectedNiche = niches.find(n => n.id === selectedNicheId) || niches[0];

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              ماتریس ۴ گانه ارزیابی نیچ (Niche Opportunity Matrix)
            </h3>
            <span className="text-[11px] text-zinc-400">
              موقعیت نیچ‌ها در تلاقی دو محور «تقاضای تماشاگر» و «شدت رقابت بازار»
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          NICHE_QUADRANT
        </span>
      </div>

      {/* Visual Quadrant Matrix */}
      <div className="relative aspect-4/3 sm:aspect-16/9 w-full rounded-xl bg-zinc-950 p-4 border border-zinc-800 overflow-hidden select-none">
        {/* Quadrant Labels */}
        <div className="absolute top-3 right-3 text-right">
          <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
            <Sparkles className="h-3 w-3" /> منطقه طلایی (تقاضای بالا + رقابت کم)
          </span>
          <span className="text-[10px] text-zinc-500">بهترین مقصد برای کانال‌های نوپا</span>
        </div>

        <div className="absolute top-3 left-3 text-left">
          <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1 justify-end">
            میدان سرخ (تقاضای بالا + رقابت شدید) <AlertTriangle className="h-3 w-3" />
          </span>
          <span className="text-[10px] text-zinc-500">نیازمند کیفیت هالیوودی و تمایز</span>
        </div>

        <div className="absolute bottom-3 right-3 text-right">
          <span className="text-[11px] font-bold text-blue-400">میکرو نیچ (تقاضای کم + رقابت کم)</span>
          <span className="text-[10px] text-zinc-500 block">پتانسیل فروش محصول گران‌قیمت</span>
        </div>

        <div className="absolute bottom-3 left-3 text-left">
          <span className="text-[11px] font-bold text-rose-500">منطقه مرگ (تقاضای کم + رقابت زیاد)</span>
          <span className="text-[10px] text-zinc-500 block">اکیداً خودداری شود</span>
        </div>

        {/* Axis Crosshairs */}
        <line className="stroke-zinc-800" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-800/80" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-zinc-800/80" />

        {/* Axis indicators */}
        <span className="absolute top-1/2 right-2 -translate-y-6 text-[9px] font-mono text-zinc-500">← رقابت کمتر</span>
        <span className="absolute top-1/2 left-2 -translate-y-6 text-[9px] font-mono text-zinc-500">رقابت بیشتر →</span>
        <span className="absolute top-2 left-1/2 translate-x-2 text-[9px] font-mono text-zinc-500">↑ تقاضای بیشتر</span>
        <span className="absolute bottom-2 left-1/2 translate-x-2 text-[9px] font-mono text-zinc-500">↓ تقاضای کمتر</span>

        {/* Plotted Niche Nodes */}
        {niches.map(niche => {
          // In RTL matrix:
          // x is competition: 0 (right) to 100 (left)
          // y is demand: 0 (bottom) to 100 (top)
          const isSelected = selectedNicheId === niche.id;
          const leftPercent = niche.x; // competition from left (higher competition = further left)
          const bottomPercent = niche.y; // demand from bottom (higher demand = higher up)

          return (
            <div
              key={niche.id}
              onClick={() => setSelectedNicheId(niche.id)}
              style={{
                left: `${leftPercent}%`,
                bottom: `${bottomPercent}%`,
              }}
              className="absolute -translate-x-1/2 translate-y-1/2 cursor-pointer group z-10"
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                  isSelected
                    ? 'bg-red-600 text-white scale-110 shadow-lg ring-2 ring-white/30 font-bold'
                    : 'bg-zinc-900/90 text-zinc-300 border border-zinc-700 hover:border-zinc-400 hover:text-white'
                }`}
              >
                <div className={`h-2 w-2 rounded-full ${isSelected ? 'bg-white animate-ping' : 'bg-red-500'}`} />
                <span className="whitespace-nowrap">{niche.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Niche Detail Card */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-500" />
            <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
              کالبدشکافی نیچ: {selectedNiche.name}
            </h4>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-zinc-500">میانگین CPM: <strong className="text-emerald-600 dark:text-emerald-400">{selectedNiche.cpm}</strong></span>
            <span className="text-zinc-500">اسپانسر: <strong className="text-blue-600 dark:text-blue-400">{selectedNiche.sponsorPotential}</strong></span>
          </div>
        </div>

        <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
          {selectedNiche.recommendation}
        </p>

        <div className="flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="font-semibold">جامعه مخاطب غالب:</span>
          <span>{selectedNiche.audienceType}</span>
        </div>
      </div>
    </div>
  );
};
