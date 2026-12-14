import React, { useState } from 'react';
import { 
  Stethoscope, AlertCircle, ArrowLeft, RotateCcw, 
  Sparkles, CheckCircle2, BookOpen, FlaskConical, Target
} from 'lucide-react';
import { ytDoctorDiagnosticHub } from '../../assets/images';

interface ProblemSolverProps {
  onNavigate: (slug: string) => void;
}

type ProblemCategory = 'growth' | 'packaging' | 'content' | 'audience' | 'monetization' | 'policy';

interface DiagnosisResult {
  title: string;
  problemCode: string;
  rootCause: string;
  explanation: string;
  recommendedActions: string[];
  experiment: {
    hypothesis: string;
    variable: string;
    duration: string;
    targetMetric: string;
  };
  playbookSlug: string;
  playbookTitle: string;
}

export const ProblemSolver: React.FC<ProblemSolverProps> = ({ onNavigate }) => {
  const [step, setStep] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory>('growth');
  const [problemDescription, setProblemDescription] = useState<string>('low-views');
  
  // Interactive diagnostic parameters
  const [impressions, setImpressions] = useState<'low' | 'normal' | 'high' | 'unknown'>('low');
  const [ctr, setCtr] = useState<'low' | 'normal' | 'high' | 'unknown'>('low');
  const [retention, setRetention] = useState<'low' | 'normal' | 'high' | 'unknown'>('normal');
  const [trafficSource, setTrafficSource] = useState<'browse' | 'search' | 'suggested' | 'shorts' | 'unknown'>('browse');

  const categories: { id: ProblemCategory; title: string; desc: string }[] = [
    { id: 'growth', title: 'رشد و بازدید (Views & Reach)', desc: 'افت ویو، کمبود ایمپرشن یا توقف ناگهانی رشد' },
    { id: 'packaging', title: 'بسته‌بندی و کلیک (CTR & Packaging)', desc: 'ایمپرشن بالا با کلیک ضعیف، عنوان و تامبنیل' },
    { id: 'content', title: 'محتوا و نگه‌داشت (Retention & Hook)', desc: 'ریزش در ثانیه ۳۰، افت واچ‌تایم و افت ریتم' },
    { id: 'audience', title: 'مخاطب و تبدیل (Conversion)', desc: 'ویو خوب بدون سابسکرایبر یا جذب مخاطب غیرهدف' },
    { id: 'monetization', title: 'درآمد و اسپانسر (Monetization)', desc: 'رد شدن در YPP، افت RPM یا نبود اسپانسر' },
    { id: 'policy', title: 'کپی‌رایت و قوانین (Copyright & Policy)', desc: 'کلیم، استرایک یا اخطار محتوای تکراری' },
  ];

  const problemOptions: Record<ProblemCategory, { id: string; label: string }[]> = {
    growth: [
      { id: 'low-views', label: 'ویدیوهایم به طور کلی بازدید پایینی دارند' },
      { id: 'stagnation', label: 'رشد کانال بعد از یک دوره خوب ناگهان متوقف شده' },
      { id: 'cliff-drop', label: 'ویدیو در ۲۴ ساعت اول خوب بود اما بعداً روی صفر ایستاد' },
    ],
    packaging: [
      { id: 'low-ctr', label: 'نسبت کلیک (CTR) کمتر از ۳ درصد است' },
      { id: 'high-imp-no-clicks', label: 'ایمپرشن بسیار بالاست اما کسی کلیک نمی‌کند' },
    ],
    content: [
      { id: 'early-drop', label: 'بیش از ۵۰٪ مخاطبان در ۳۰ ثانیه اول ویدیو را می‌بندند' },
      { id: 'low-avd', label: 'میانگین مدت تماشای ویدیوی ۱۰ دقیقه‌ای زیر ۲ دقیقه است' },
    ],
    audience: [
      { id: 'views-no-subs', label: 'ویدیو چند هزار ویو می‌گیرد اما سابسکرایبر اضافه نمی‌شود' },
      { id: 'no-returning', label: 'تماشاگران قدیمی ویدیوی جدید را باز نمی‌کنند' },
    ],
    monetization: [
      { id: 'reused-content', label: 'درخواست YPP به دلیل Reused Content رد شد' },
      { id: 'no-sponsors', label: 'نمی‌توانم با برندها برای اسپانسری توافق کنم' },
    ],
    policy: [
      { id: 'content-id', label: 'روی ویدیو ادعای کپی‌رایت کلیم (Content ID) خورده است' },
      { id: 'copyright-strike', label: 'اخطار رسمی کپی‌رایت استرایک دریافت کرده‌ام' },
    ],
  };

  const calculateDiagnosis = (): DiagnosisResult => {
    // Logic synthesizing the inputs
    if (impressions === 'high' && (ctr === 'low' || ctr === 'unknown')) {
      return {
        title: 'بحران بسته‌بندی و تامبنیل (Packaging Bottleneck)',
        problemCode: 'PACKAGING_FAIL',
        rootCause: 'الگوریتم در حال توزیع ویدیو به جامعه بزرگی است، اما تامبنیل و عنوان جذابیت بصری و کنجکاوی لازم را ایجاد نمی‌کنند.',
        explanation: 'وقتی ایمپرشن وجود دارد یعنی موضوع تقاضا دارد و یوتیوب مایل است آن را نشان دهد، اما اتلاف فرصت در لایه کلیک رخ می‌دهد.',
        recommendedActions: [
          'تامبنیل را کاملاً بازطراحی کنید (سوژه بزرگ‌تر، حداکثر ۲ کلمه فونت ضخیم فارسی، کنتراست شدید).',
          'عنوان را به ساختار ۳ تا ۵ کلمه‌ای کنجکاوکننده تغییر دهید.',
          'تست A/B تامبنیل جدید را تا ۴۸ ساعت رصد کنید.',
          'مطمئن شوید در نسخه موبایل متن زیر برچسب زمان (Timestamp) قرار نگرفته است.',
        ],
        experiment: {
          hypothesis: 'اگر رنگ پس‌زمینه تامبنیل از تیره به زرد با کنتراست بالا تغییر کند و تیتر کوتاه‌تر شود، CTR حداقل ۵۰٪ رشد می‌کند.',
          variable: 'تامبنیل و عنوان ویدیو',
          duration: '۴۸ ساعت',
          targetMetric: 'رشد CTR از زیر ۳٪ به بالای ۵٪',
        },
        playbookSlug: 'docs/package/thumbnail-design',
        playbookTitle: 'طراحی تامبنیل با خوانایی RTL',
      };
    }

    if (ctr === 'high' && retention === 'low') {
      return {
        title: 'شکاف وعده و تحویل محتوا (Promise-Delivery Mismatch)',
        problemCode: 'HOOK_DECEPTION',
        rootCause: 'تامبنیل افراد را به شدت جذب کرده است، اما ثانیه‌های اول ویدیو ناامیدکننده، کند یا فاقد پاسخ مستقیم بوده است.',
        explanation: 'این الگو نشان‌دهنده یک کلیک‌بیت ضعیف یا مقدمه‌چینی بیش از حد طولانی است که مخاطب را فراری می‌دهد.',
        recommendedActions: [
          'اینترو، تیتراژ و سلام و احوالپرسی طولانی را کاملاً حذف کنید.',
          'در ۵ ثانیه اول بلافاصله به قولی که در تامبنیل دادید اشاره کنید.',
          'از تکنیک برش سریع (Jump Cut) برای حذف تمام سکوت‌ها در ۳۰ ثانیه اول استفاده کنید.',
          'وعده اصلی را زودتر از دقیقه ۳ پاسخ دهید.',
        ],
        experiment: {
          hypothesis: 'اگر در ویدیوی بعدی اینترو حذف شود و پاسخ سریع در ثانیه ۱۰ ارائه گردد، ریزش ۳۰ ثانیه به زیر ۳۵٪ می‌رسد.',
          variable: 'ساختار سناریوی ۳۰ ثانیه آغازین',
          duration: 'ویدیوی بعدی',
          targetMetric: 'افزایش Retention ثانیه ۳۰ به بالای ۶۵٪',
        },
        playbookSlug: 'docs/solve/low-retention',
        playbookTitle: 'مخاطبان در ثانیه ۳۰ ویدیو را می‌بندند',
      };
    }

    if (impressions === 'low' && trafficSource === 'browse') {
      return {
        title: 'ضعف در تقاضای موضوع و هویت نیچ (Topic Demand Deficit)',
        problemCode: 'LOW_DEMAND_TOPIC',
        rootCause: 'موضوع برای عمق دایره فعلی مشترکان جذاب نبوده و در نتیجه یوتیوب آن را به فید Browse نفرستاده است.',
        explanation: 'الگوریتم متوجه شده است که حتی ۱۰ نفر اول هم اشتیاقی به تماشای این موضوع نشان نداده‌اند.',
        recommendedActions: [
          'موضوعات ۳ ویدیوی آینده را با ابزارهای سرچ ترند و بخش Research استودیو اعتبارسنجی کنید.',
          'از نظرسنجی تب Community برای سنجش عطش مخاطبان به موضوعات پیش‌رو استفاده کنید.',
          'به جای موضوعات کلی، یک معضل داغ و ملموس مخاطب را نشانه بگیرید.',
        ],
        experiment: {
          hypothesis: 'اگر ویدیوی بعدی بر اساس بیشترین رای نظرسنجی کامیونیتی ساخته شود، ایمپرشن ۲ برابر می‌شود.',
          variable: 'روش انتخاب موضوع',
          duration: '۷ روز پس از آپلود',
          targetMetric: 'رشد Impressions اولیه به بیش از ۳,۰۰۰ بار',
        },
        playbookSlug: 'docs/build/niche-selection',
        playbookTitle: 'فرمول انتخاب نیچ پایدار',
      };
    }

    // Default general diagnosis
    return {
      title: 'ناهماهنگی سیگنال‌های تعامل و کشف (Audience Alignment Gap)',
      problemCode: 'GENERAL_MISALIGNMENT',
      rootCause: 'ویدیوی شما در یک حلقه بازخورد مثبت قرار نگرفته است؛ تعادل بین جذابیت کلیک و رضایت تماشا برقرار نیست.',
      explanation: 'یوتیوب برای ادامه توزیع ویدیو به ترکیب همزمان CTR مناسب و نگه‌داشت بالای ۴۰٪ نیاز دارد.',
      recommendedActions: [
        'گزارش کالبدشکافی ویدیو (Post-Mortem) را تکمیل کنید.',
        'چک‌لیست قبل از ضبط و بسته‌بندی را برای ویدیوی بعدی الزامی کنید.',
        'ویدیوی بعدی را با تمرکز بر یک سرفصل مشخص از پلی‌لیست‌های پربازدید قبلی بسازید.',
      ],
      experiment: {
        hypothesis: 'تمرکز بر یک ایده اثبات‌شده با ساختار سناریوی استاندارد ۵ بخشی باعث بهبود همزمان ویو و رضایت خواهد شد.',
        variable: 'سناریونویسی و ریتم تدوین',
        duration: '۱ ماه',
        targetMetric: 'افزایش میانگین واچ‌تایم کانال به بالای ۳۵٪',
      },
      playbookSlug: 'docs/solve/low-views',
      playbookTitle: 'ویدیوهایم بازدید نمی‌گیرند',
    };
  };

  const diagnosis = calculateDiagnosis();

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-red-50 dark:bg-red-950/40 px-3 py-1 text-xs font-semibold text-red-700 dark:text-red-400">
          <Stethoscope className="h-4 w-4" />
          <span>دکتر یوتیوب (YouTube Doctor)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
          سیستم عیب‌یابی و نجات کانال
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          داده‌های واقعی وضعیت ویدیوی خود را وارد کنید تا ریشه بحران، نسخه درمان و آزمایش عملیاتی مناسب را دریافت کنید.
        </p>

        {/* Visual Diagnostic Console Banner */}
        <div className="pt-2">
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 shadow-xs relative aspect-21/9 max-h-[220px]">
            <img
              src={ytDoctorDiagnosticHub}
              alt="کنسول هوشمند عیب‌یابی دکتر یوتیوب"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent flex items-end p-4">
              <span className="text-xs text-zinc-300 font-mono flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                <span>YOUTUBE_DIAGNOSTIC_ENGINE // SYSTEM_READY</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-3 mb-8 text-xs font-medium">
        <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-red-600 dark:text-red-400' : 'text-zinc-400'}`}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px]">۱</span>
          <span>دسته‌بندی بحران</span>
        </div>
        <span className="text-zinc-300 dark:text-zinc-700">—</span>
        <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-red-600 dark:text-red-400' : 'text-zinc-400'}`}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px]">۲</span>
          <span>ثبت سیگنال‌های آنالیتیکس</span>
        </div>
        <span className="text-zinc-300 dark:text-zinc-700">—</span>
        <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-red-600 dark:text-red-400' : 'text-zinc-400'}`}>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px]">۳</span>
          <span>تشخیص و نسخه درمان</span>
        </div>
      </div>

      {/* Step 1: Category & Problem Selection */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setProblemDescription(problemOptions[cat.id][0]?.id || '');
                }}
                className={`p-4 rounded-xl border text-right transition-all ${
                  selectedCategory === cat.id
                    ? 'border-red-500 bg-red-50/50 shadow-xs dark:border-red-600 dark:bg-red-950/20'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60'
                }`}
              >
                <span className="text-xs font-bold text-zinc-900 dark:text-white block mb-1">
                  {cat.title}
                </span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {cat.desc}
                </span>
              </button>
            ))}
          </div>

          {/* Sub-problem choice */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-3">
            <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 block">
              دقیقاً کدام مورد وضعیت شما را توصیف می‌کند؟
            </label>
            <div className="space-y-2">
              {problemOptions[selectedCategory].map(opt => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                    problemDescription === opt.id
                      ? 'border-red-500 bg-red-50/30 text-red-950 dark:border-red-700 dark:bg-red-950/30 dark:text-red-200 font-medium'
                      : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="problem"
                    value={opt.id}
                    checked={problemDescription === opt.id}
                    onChange={() => setProblemDescription(opt.id)}
                    className="accent-red-600"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-red-700 transition-colors"
            >
              <span>مرحله بعد: بررسی سیگنال‌ها</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Input Studio Signals */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-3">
              وضعیت متریک‌های ویدیوی اخیر در YouTube Studio
            </h3>

            {/* Impressions */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                ۱. تعداد نمایش تامبنیل (Impressions) چگونه است؟
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {(['low', 'normal', 'high', 'unknown'] as const).map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setImpressions(val)}
                    className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                      impressions === val
                        ? 'border-red-600 bg-red-50 text-red-700 font-semibold dark:border-red-500 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {val === 'low' ? 'پایین (زیر ۵۰۰)' : val === 'normal' ? 'معمولی (۵۰۰ تا ۵k)' : val === 'high' ? 'بالا (بالای ۵k)' : 'نمی‌دانم'}
                  </button>
                ))}
              </div>
            </div>

            {/* CTR */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                ۲. نسبت کلیک (CTR) چقدر است؟
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {(['low', 'normal', 'high', 'unknown'] as const).map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setCtr(val)}
                    className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                      ctr === val
                        ? 'border-red-600 bg-red-50 text-red-700 font-semibold dark:border-red-500 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {val === 'low' ? 'پایین (زیر ۳٪)' : val === 'normal' ? 'معمولی (۳٪ تا ۶٪)' : val === 'high' ? 'عالی (بالای ۶٪)' : 'نمی‌دانم'}
                  </button>
                ))}
              </div>
            </div>

            {/* Retention */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                ۳. وضعیت نگه‌داشت مخاطب (Retention) در ثانیه ۳۰ چگونه است؟
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {(['low', 'normal', 'high', 'unknown'] as const).map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRetention(val)}
                    className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                      retention === val
                        ? 'border-red-600 bg-red-50 text-red-700 font-semibold dark:border-red-500 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {val === 'low' ? 'ریزش شدید (زیر ۵۰٪)' : val === 'normal' ? 'معمولی (۵۰٪ تا ۶۵٪)' : val === 'high' ? 'عالی (بالای ۶۵٪)' : 'نمی‌دانم'}
                  </button>
                ))}
              </div>
            </div>

            {/* Traffic Source */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                ۴. منبع ترافیک اصلی (Traffic Source) ویدیو کدام است؟
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {(['browse', 'search', 'suggested', 'shorts', 'unknown'] as const).map(val => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setTrafficSource(val)}
                    className={`py-2 px-3 rounded-lg border text-center transition-colors ${
                      trafficSource === val
                        ? 'border-red-600 bg-red-50 text-red-700 font-semibold dark:border-red-500 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    {val === 'browse' ? 'Browse (صفحه اول)' : val === 'search' ? 'Search (جستجو)' : val === 'suggested' ? 'Suggested (پیشنهادها)' : val === 'shorts' ? 'Shorts Feed' : 'نامشخص'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={() => setStep(1)}
              className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              بازگشت به انتخاب مشکل
            </button>

            <button
              onClick={() => setStep(3)}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-red-700 transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>مشاهده تشخیص تخصصی دکتر یوتیوب</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Synthesis & Prescription */}
      {step === 3 && (
        <div className="space-y-6">
          {/* Diagnostic Card */}
          <div className="rounded-xl border border-red-200 bg-red-50/30 p-6 dark:border-red-900/40 dark:bg-red-950/20 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-200 dark:border-red-900/40 pb-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <span className="text-xs font-mono font-bold text-red-700 dark:text-red-400">
                  DIAGNOSIS // {diagnosis.problemCode}
                </span>
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                اعتبارسنجی شده توسط الگوریتم ارزیابی
              </span>
            </div>

            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
              {diagnosis.title}
            </h2>

            <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>ریشه بحران: </strong> {diagnosis.rootCause}
            </p>

            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {diagnosis.explanation}
            </p>
          </div>

          {/* Action Prescription */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-white">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>اقدامات پیشنهادی نجات (Prescribed Action Plan)</span>
            </div>
            <ul className="space-y-2.5 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed pr-4 list-decimal">
              {diagnosis.recommendedActions.map((act, i) => (
                <li key={i}>{act}</li>
              ))}
            </ul>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                پلی‌بوک تخصصی برای اجرای گام‌به‌گام این سناریو:
              </span>
              <button
                onClick={() => onNavigate(diagnosis.playbookSlug)}
                className="flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>باز کردن پلی‌بوک: {diagnosis.playbookTitle}</span>
              </button>
            </div>
          </div>

          {/* Experiment Protocol Box */}
          <div className="rounded-xl border border-violet-200 bg-violet-50/40 p-5 dark:border-violet-900/40 dark:bg-violet-950/20 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-violet-800 dark:text-violet-300">
              <FlaskConical className="h-4 w-4" />
              <span>طراحی آزمایش اصلاحی (Next Creator Experiment)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white/70 dark:bg-zinc-900/70 rounded-lg border border-violet-100 dark:border-violet-900/30">
                <span className="text-zinc-400 block mb-1">فرضیه آزمایش (Hypothesis)</span>
                <span className="text-zinc-800 dark:text-zinc-200 font-medium">{diagnosis.experiment.hypothesis}</span>
              </div>
              <div className="p-3 bg-white/70 dark:bg-zinc-900/70 rounded-lg border border-violet-100 dark:border-violet-900/30">
                <span className="text-zinc-400 block mb-1">متغیر تحت تست (Variable)</span>
                <span className="text-zinc-800 dark:text-zinc-200 font-medium">{diagnosis.experiment.variable}</span>
              </div>
              <div className="p-3 bg-white/70 dark:bg-zinc-900/70 rounded-lg border border-violet-100 dark:border-violet-900/30">
                <span className="text-zinc-400 block mb-1">طول دوره سنجش</span>
                <span className="text-zinc-800 dark:text-zinc-200 font-medium">{diagnosis.experiment.duration}</span>
              </div>
              <div className="p-3 bg-white/70 dark:bg-zinc-900/70 rounded-lg border border-violet-100 dark:border-violet-900/30">
                <span className="text-zinc-400 block mb-1">متریک هدف</span>
                <span className="text-violet-700 dark:text-violet-400 font-semibold">{diagnosis.experiment.targetMetric}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>عیب‌یابی یک ویدیوی دیگر با دکتر یوتیوب</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
