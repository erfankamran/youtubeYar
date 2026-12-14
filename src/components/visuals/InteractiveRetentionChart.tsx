import React, { useState } from 'react';
import { Play, AlertTriangle, TrendingUp, TrendingDown, Sparkles, CheckCircle2 } from 'lucide-react';

interface TimelineEvent {
  time: string;
  second: number;
  percentage: number;
  label: string;
  type: 'hook' | 'dip' | 'spike' | 'steady' | 'outro';
  title: string;
  description: string;
  advice: string;
}

export const InteractiveRetentionChart: React.FC = () => {
  const [selectedSecond, setSelectedSecond] = useState<number>(30);

  const events: TimelineEvent[] = [
    {
      time: '۰۰:۰۰',
      second: 0,
      percentage: 100,
      label: 'شروع و ثانیه ۱',
      type: 'hook',
      title: 'قلاب بصری و کلامی (The First Frame)',
      description: 'تایید فوری انتخاب مخاطب: در این ثانیه تماشاگر باید بلافاصله مطمئن شود روی ویدیوی درست کلیک کرده است.',
      advice: 'از سلام و احوالپرسی یا پخش لوگوموشن پرهیز کنید؛ کات به تصویر پرانرژی و بیان صورت مسئله.',
    },
    {
      time: '۰۰:۳۰',
      second: 30,
      percentage: 64,
      label: 'پایان ثانیه ۳۰',
      type: 'dip',
      title: 'مهم‌ترین فیلتر الگوریتم (The 30s Drop-off)',
      description: 'ریزش طبیعی افراد کم‌حوصله. اگر نمودار بالای ۶۵٪ بماند، سیگنال ویدیوی برنده برای بخش Browse صادر می‌شود.',
      advice: 'ارائه یک راه‌حل اولیه سریع (Quick Win) در این ثانیه مانع ریزش دومین گروه مخاطبان می‌شود.',
    },
    {
      time: '۰۲:۱۵',
      second: 135,
      percentage: 58,
      label: 'دقیقه ۲:۱۵',
      type: 'spike',
      title: 'جهش رو به بالا (Spike Replay)',
      description: 'نقطه شوک ریتمی یا نکته کلیدی غافلگیرکننده که مخاطبان آن را به عقب برگردانده‌اند تا مجدداً بشنوند.',
      advice: 'استفاده از ترنزیشن صوتی، نمودار مقایسه‌ای یا فکت شوکه‌کننده باعث ایجاد این جهش‌های حیاتی می‌شود.',
    },
    {
      time: '۰۵:۰۰',
      second: 300,
      percentage: 42,
      label: 'دقیقه ۵:۰۰',
      type: 'dip',
      title: 'تله اسپانسر یا اطناب کلام (Monotony Dip)',
      description: 'افت مقطعی ناشی از یکنواختی لحن یا تبلیغ اسپانسر ناهماهنگ با محتوا.',
      advice: 'اسپانسر را در دل موضوع ترکیب کنید (Integration)، نه اینکه یکباره ویدیوی اصلی را برای ۲ دقیقه قطع کنید.',
    },
    {
      time: '۰۸:۴۵',
      second: 525,
      percentage: 38,
      label: 'دقیقه ۸:۴۵',
      type: 'outro',
      title: 'پرتاب پیوسته به ویدیوی بعد (Seamless Outro)',
      description: 'پایان بدون گفتن کلمات پایانی کلیشه‌ای. مخاطب قبل از اینکه متوجه پایان ویدیو شود، روی کارت پیشنهادی کلیک می‌کند.',
      advice: 'هرگز نگویید «خب به پایان رسیدیم»، بلکه بگویید «اگر این راهکار را دوست داشتید، ویدیوی بعدی که روی صفحه آمده مکمل شماست».',
    },
  ];

  const currentEvent = events.find(e => e.second === selectedSecond) || events[1];

  // SVG points for retention curve: (x, y) coordinates normalized to 0-100%
  const curvePoints = [
    { x: 0, y: 10 },
    { x: 5, y: 25 },
    { x: 10, y: 36 },
    { x: 25, y: 42 },
    { x: 45, y: 40 },
    { x: 60, y: 55 },
    { x: 75, y: 58 },
    { x: 90, y: 62 },
    { x: 100, y: 68 },
  ];

  const pathData = `M ${curvePoints.map(p => `${p.x * 6},${p.y * 3}`).join(' L ')}`;
  const areaData = `${pathData} L 600,240 L 0,240 Z`;

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              نمودار تعاملی نگه‌داشت مخاطب (Interactive Retention Curve)
            </h3>
            <span className="text-[11px] text-zinc-400">
              روی نقاط کلیدی یا ثانیه‌ها کلیک کنید تا ریشه رفتار تماشاگر و نسخه اصلاحی را ببینید
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          AUDIENCE_RETENTION_LAB
        </span>
      </div>

      {/* SVG Chart Area */}
      <div className="relative w-full overflow-hidden rounded-xl bg-zinc-950 p-4 border border-zinc-800">
        <div className="flex justify-between text-[10px] font-mono text-zinc-500 mb-2">
          <span>۱۰۰٪ نگه‌داشت</span>
          <span>میانگین ویدیوی برنده: بالای ۵۰٪</span>
          <span>۰:۰۰ الی ۱۰:۰۰ دقیقه</span>
        </div>

        <div className="relative h-48 w-full">
          <svg viewBox="0 0 600 240" className="w-full h-full overflow-visible" preserveAspectRatio="none">
            {/* Grid lines */}
            <line x1="0" y1="60" x2="600" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="0" y1="120" x2="600" y2="120" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="0" y1="180" x2="600" y2="180" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

            {/* Threshold Line (50% retention benchmark) */}
            <line x1="0" y1="120" x2="600" y2="120" stroke="rgba(16,185,129,0.3)" strokeWidth="1.5" strokeDasharray="6 4" />

            {/* Gradient Fill under the curve */}
            <defs>
              <linearGradient id="retentionGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path d={areaData} fill="url(#retentionGrad)" />

            {/* Main Retention Line */}
            <path d={pathData} fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Interactive Pins on Chart */}
            {events.map(ev => {
              // map second (0-600s) to x coordinate (0-600)
              const xPos = (ev.second / 600) * 600;
              // map percentage (100% -> y: 30, 0% -> y: 240)
              const yPos = 240 - (ev.percentage / 100) * 210;
              const isSelected = selectedSecond === ev.second;

              return (
                <g key={ev.second} onClick={() => setSelectedSecond(ev.second)} className="cursor-pointer">
                  <circle
                    cx={xPos}
                    cy={yPos}
                    r={isSelected ? 7 : 4.5}
                    className={`transition-all duration-200 ${
                      isSelected
                        ? 'fill-white stroke-red-500 stroke-[3px]'
                        : 'fill-red-500 hover:fill-white'
                    }`}
                  />
                  {isSelected && (
                    <line x1={xPos} y1={yPos} x2={xPos} y2="240" stroke="rgba(255,255,255,0.3)" strokeDasharray="2 2" />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Timeline Event Chips */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-zinc-800/80 mt-2">
          {events.map(ev => (
            <button
              key={ev.second}
              onClick={() => setSelectedSecond(ev.second)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                selectedSecond === ev.second
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
              }`}
            >
              <span>{ev.time} ({ev.label})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Timestamp Insight Card */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {currentEvent.type === 'hook' && <Sparkles className="h-4 w-4 text-amber-500" />}
            {currentEvent.type === 'dip' && <TrendingDown className="h-4 w-4 text-rose-500" />}
            {currentEvent.type === 'spike' && <TrendingUp className="h-4 w-4 text-emerald-500" />}
            {currentEvent.type === 'outro' && <CheckCircle2 className="h-4 w-4 text-blue-500" />}
            <span className="text-xs font-bold text-zinc-900 dark:text-white">
              {currentEvent.title} — در زمان {currentEvent.time}
            </span>
          </div>
          <span className="font-mono text-xs font-bold text-red-600 dark:text-red-400">
            {currentEvent.percentage}٪ مخاطبان باقی‌مانده
          </span>
        </div>

        <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {currentEvent.description}
        </p>

        <div className="p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs">
          <strong className="text-zinc-800 dark:text-zinc-200 block mb-1">
            نسخه درمان و مهندسی این ثانیه:
          </strong>
          <span className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {currentEvent.advice}
          </span>
        </div>
      </div>
    </div>
  );
};
