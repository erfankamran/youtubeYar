import React, { useState } from 'react';
import { 
  BarChart3, Eye, MousePointerClick, Clock, Users, DollarSign,
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, HelpCircle
} from 'lucide-react';
import { analyticsRetentionVisual } from '../../assets/images';

interface MetricBenchmark {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  status: 'good' | 'warning' | 'critical';
  explanation: string;
}

export const AnalyticsDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reach' | 'retention' | 'audience' | 'revenue'>('reach');
  const [selectedScenario, setSelectedScenario] = useState<'balanced' | 'packaging_fail' | 'clickbait_trap'>('balanced');

  const scenarios: Record<string, { title: string; desc: string; metrics: Record<string, MetricBenchmark[]> }> = {
    balanced: {
      title: 'ویدیوی متوازن و برنده (الگوی مطلوب)',
      desc: 'ویدیویی که با بسته‌بندی واقع‌گرایانه و ریتم قوی، سیگنال رضایت به الگوریتم ارسال کرده است.',
      metrics: {
        reach: [
          { label: 'Impressions (دفعات نمایش)', value: '۸۴,۲۰۰', change: '+۴۲٪', isPositive: true, status: 'good', explanation: 'یوتیوب در حال پیشنهاد ویدیو به مخاطبان در فید اصلی است.' },
          { label: 'Impressions CTR (نسبت کلیک)', value: '۶.۸٪', change: '+۱.۴٪', isPositive: true, status: 'good', explanation: 'نرخ کلیک بالاتر از میانگین ۵٪ کانال است.' },
          { label: 'Views (کل بازدیدها)', value: '۹,۴۱۰', change: '+۳۵٪', isPositive: true, status: 'good', explanation: 'رشد ارگانیک پایدار از Browse Features.' },
        ],
        retention: [
          { label: 'Average View Duration (AVD)', value: '۵:۱۲ دقیقه', change: '+۲۲٪', isPositive: true, status: 'good', explanation: 'بیش از ۵۰٪ ویدیوی ۱۰ دقیقه‌ای تماشا شده است.' },
          { label: 'نگه‌داشت در ثانیه ۳۰', value: '۷۱٪', change: '+۸٪', isPositive: true, status: 'good', explanation: 'قلاب اولیه قوی بوده و کمترین ریزش اولیه را داشته است.' },
        ],
        audience: [
          { label: 'Returning Viewers (تماشاگران بازگشتی)', value: '۲,۸۴۰', change: '+۱۹٪', isPositive: true, status: 'good', explanation: 'مشترکان قبلی برای دیدن محتوای جدید بازگشته‌اند.' },
          { label: 'New Subscribers (مشترکان جدید)', value: '+۱۴۲', change: '+۲۸٪', isPositive: true, status: 'good', explanation: 'نرخ تبدیل بازدیدکننده به سابسکرایبر بسیار مطلوب است.' },
        ],
        revenue: [
          { label: 'RPM (درآمد به ازای ۱۰۰۰ ویو)', value: '$۳.۸۵', change: '+۱۲٪', isPositive: true, status: 'good', explanation: 'مخاطبان هدف و موضوع باارزش تجاری بالا.' },
          { label: 'Estimated Revenue (درآمد برآوردی)', value: '$۳۶.۲۲', change: '+۳۱٪', isPositive: true, status: 'good', explanation: 'درآمد ارگانیک حاصل از تبلیغات استریم.' },
        ],
      },
    },
    packaging_fail: {
      title: 'بحران بسته‌بندی (High Impressions, Low CTR)',
      desc: 'یوتیوب ویدیو را به افراد نشان داده اما به دلیل تامبنیل شلوغ یا عنوان ضعیف، کسی روی آن کلیک نکرده است.',
      metrics: {
        reach: [
          { label: 'Impressions (دفعات نمایش)', value: '۴۵,۰۰۰', change: '+۱۰٪', isPositive: true, status: 'good', explanation: 'سیستم شانس کافی به ویدیو داده است.' },
          { label: 'Impressions CTR (نسبت کلیک)', value: '۱.۹٪', change: '-۴۸٪', isPositive: false, status: 'critical', explanation: 'بسیار کمتر از استاندارد؛ تامبنیل نادیده گرفته شده است.' },
          { label: 'Views (کل بازدیدها)', value: '۸۵۵', change: '-۶۵٪', isPositive: false, status: 'critical', explanation: 'تلفات شدید در دروازه ورود به ویدیو.' },
        ],
        retention: [
          { label: 'Average View Duration (AVD)', value: '۴:۳۰ دقیقه', change: '+۵٪', isPositive: true, status: 'good', explanation: 'کسانی که وارد شدند راضی بودند؛ یعنی محتوا خوب است!' },
          { label: 'نگه‌داشت در ثانیه ۳۰', value: '۶۴٪', change: '۰٪', isPositive: true, status: 'good', explanation: 'محتوا مشکلی ندارد؛ مشکل ۱۰۰٪ از بسته‌بندی است.' },
        ],
        audience: [
          { label: 'Returning Viewers', value: '۳۱۰', change: '-۴۰٪', isPositive: false, status: 'warning', explanation: 'حتی مشترکان قدیمی هم ترغیب به کلیک نشدند.' },
          { label: 'New Subscribers', value: '+۱۲', change: '-۵۰٪', isPositive: false, status: 'warning', explanation: 'کمبود بازدید مانع عضویت‌های جدید شده است.' },
        ],
        revenue: [
          { label: 'RPM', value: '$۲.۹۰', change: '۰٪', isPositive: true, status: 'good', explanation: 'نرخ پرداخت نرمال است.' },
          { label: 'Estimated Revenue', value: '$۲.۴۷', change: '-۷۰٪', isPositive: false, status: 'critical', explanation: 'افت شدید درآمد به خاطر افت تعداد ویو.' },
        ],
      },
    },
    clickbait_trap: {
      title: 'تله کلیک‌بیت فریبنده (High CTR, Low Retention)',
      desc: 'تامبنیل افراد را کشانده اما در ۳۰ ثانیه اول همه فرار کرده‌اند چون ویدیو به قولش عمل نکرده است.',
      metrics: {
        reach: [
          { label: 'Impressions', value: '۱۸,۲۰۰', change: '-۳۰٪', isPositive: false, status: 'warning', explanation: 'یوتیوب پس از مشاهده فرار مخاطبان، پخش را متوقف کرده است.' },
          { label: 'Impressions CTR', value: '۱۱.۲٪', change: '+۶۵٪', isPositive: true, status: 'good', explanation: 'کلیک بسیار بالا به دلیل عنوان وسوسه‌کننده یا دروغین.' },
          { label: 'Views', value: '۲,۰۳۸', change: '+۵٪', isPositive: true, status: 'good', explanation: 'بازدیدهای اولیه بالا اما گذرا و بدون آینده.' },
        ],
        retention: [
          { label: 'Average View Duration (AVD)', value: '۰:۴۸ دقیقه', change: '-۷۲٪', isPositive: false, status: 'critical', explanation: 'فاجعه در نگه‌داشت؛ میانگین زیر ۱ دقیقه برای ویدیوی ۸ دقیقه‌ای!' },
          { label: 'نگه‌داشت در ثانیه ۳۰', value: '۲۸٪', change: '-۵۵٪', isPositive: false, status: 'critical', explanation: 'بیش از ۷۰ درصد در ۳۰ ثانیه اول با نارضایتی فرار کرده‌اند.' },
        ],
        audience: [
          { label: 'Returning Viewers', value: '۱۲۰', change: '-۶۵٪', isPositive: false, status: 'critical', explanation: 'تخریب شدید اعتماد مخاطبان همیشگی.' },
          { label: 'New Subscribers', value: '+۳', change: '-۹۰٪', isPositive: false, status: 'critical', explanation: 'کسی حاضر نیست یک کانال غیرقابل اعتماد را سابسکرایب کند.' },
        ],
        revenue: [
          { label: 'RPM', value: '$۰.۸۰', change: '-۶۰٪', isPositive: false, status: 'critical', explanation: 'تبلیغ‌دهندگان برای ثانیه‌های فرار پول نمی‌دهند.' },
          { label: 'Estimated Revenue', value: '$۱.۶۳', change: '-۷۵٪', isPositive: false, status: 'critical', explanation: 'افت شدید سود نهایی.' },
        ],
      },
    },
  };

  const activeScenario = scenarios[selectedScenario];
  const currentMetrics = activeScenario.metrics[activeTab] || [];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <BarChart3 className="h-4 w-4" />
          <span>شبیه‌ساز تحلیلی استودیو (Studio Analytics Simulator)</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          آزمایشگاه داده و خواندن سیگنال‌های یوتیوب
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          با تغییر سناریوهای مختلف ببینید الگوریتم یوتیوب چگونه ترکیب متریک‌های CTR، Retention و واچ‌تایم را تفسیر می‌کند.
        </p>
      </div>

      {/* Scenario Selector */}
      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 mb-6 space-y-3">
        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">
          انتخاب سناریوی تحلیلی ویدیوی نمونه:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <button
            onClick={() => setSelectedScenario('balanced')}
            className={`p-3 rounded-lg border text-right transition-colors ${
              selectedScenario === 'balanced'
                ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-200 font-bold'
                : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            ویدیوی متوازن و برنده
          </button>
          <button
            onClick={() => setSelectedScenario('packaging_fail')}
            className={`p-3 rounded-lg border text-right transition-colors ${
              selectedScenario === 'packaging_fail'
                ? 'border-amber-500 bg-amber-50/50 text-amber-950 dark:border-amber-600 dark:bg-amber-950/20 dark:text-amber-200 font-bold'
                : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            بحران بسته‌بندی (Low CTR)
          </button>
          <button
            onClick={() => setSelectedScenario('clickbait_trap')}
            className={`p-3 rounded-lg border text-right transition-colors ${
              selectedScenario === 'clickbait_trap'
                ? 'border-rose-500 bg-rose-50/50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/20 dark:text-rose-200 font-bold'
                : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            تله کلیک‌بیت (Low Retention)
          </button>
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400 pt-1">
          {activeScenario.desc}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 mb-6 gap-2 text-xs">
        <button
          onClick={() => setActiveTab('reach')}
          className={`pb-3 px-3 font-semibold transition-colors border-b-2 ${
            activeTab === 'reach'
              ? 'border-red-600 text-red-600 dark:text-red-400'
              : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
          }`}
        >
          رسش و نمایش (Reach)
        </button>
        <button
          onClick={() => setActiveTab('retention')}
          className={`pb-3 px-3 font-semibold transition-colors border-b-2 ${
            activeTab === 'retention'
              ? 'border-red-600 text-red-600 dark:text-red-400'
              : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
          }`}
        >
          درگیری و نگه‌داشت (Retention)
        </button>
        <button
          onClick={() => setActiveTab('audience')}
          className={`pb-3 px-3 font-semibold transition-colors border-b-2 ${
            activeTab === 'audience'
              ? 'border-red-600 text-red-600 dark:text-red-400'
              : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
          }`}
        >
          مخاطب و تبدیل (Audience)
        </button>
        <button
          onClick={() => setActiveTab('revenue')}
          className={`pb-3 px-3 font-semibold transition-colors border-b-2 ${
            activeTab === 'revenue'
              ? 'border-red-600 text-red-600 dark:text-red-400'
              : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
          }`}
        >
          درآمد و بهره‌وری (Revenue)
        </button>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {currentMetrics.map((met, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-3"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400 font-medium">
                {met.label}
              </span>
              <span
                className={`font-mono font-bold flex items-center gap-0.5 text-xs ${
                  met.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {met.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{met.change}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white font-mono">
                {met.value}
              </span>
              <span className="text-[11px] font-semibold">
                {met.status === 'good' ? (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> وضعیت عالی
                  </span>
                ) : met.status === 'warning' ? (
                  <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" /> نیاز به بهبود
                  </span>
                ) : (
                  <span className="text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5" /> هشدار بحرانی
                  </span>
                )}
              </span>
            </div>

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 pt-2 leading-relaxed">
              {met.explanation}
            </p>
          </div>
        ))}
      </div>

      {/* Visual Retention Curve Reference */}
      <div className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white">
            <Eye className="h-4 w-4 text-red-600 dark:text-red-400" />
            <span>پیش‌نمایش بصری نمودار تماشا در رابط کاربری استودیو</span>
          </div>
          <span className="text-[11px] text-zinc-400 font-mono">
            STUDIO // RETENTION_MONITOR
          </span>
        </div>
        <div className="relative aspect-video max-h-[300px] w-full overflow-hidden bg-zinc-950">
          <img
            src={analyticsRetentionVisual}
            alt="نمودار بصری تحلیلی یوتیوب"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent flex items-end p-4">
            <p className="text-xs text-zinc-200 leading-relaxed font-medium">
              الگوی رفتار منحنی: افت شدید در ثانیه ۳۰ نشان‌دهنده شکست قلاب و شکاف وعده است؛ شیب ملایم نشان‌دهنده یکنواختی ریتم تدوین است.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
