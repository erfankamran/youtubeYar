import React from 'react';
import { 
  Search, PlaySquare, Compass, Stethoscope, TrendingUp, 
  ArrowLeft, Sparkles, CheckSquare, FileText, BarChart3, 
  BookOpen, GitBranch, Milestone
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (slug: string) => void;
  onOpenSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenSearch,
}) => {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-16">
      {/* Editorial Documentation Hero */}
      <section className="text-center space-y-5 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 shadow-xs">
          <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse" />
          <span>سیستم عامل یوتیوبرهای فارسی‌زبان</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-[1.2]">
          یادگیری، ساخت، رشد و درآمدزایی در یوتیوب
        </h1>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          مستندات استاندارد و سیستم عیب‌یابی تخصصی برای تولیدکنندگان محتوای فارسی‌زبان؛ بدون وعده‌های غیرعلمی، مبتنی بر رفتار واقعی مخاطب و سیستم توصیه‌گر یوتیوب.
        </p>

        {/* Large Search Trigger Box */}
        <div className="pt-2 max-w-xl mx-auto">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-3.5 text-xs text-zinc-400 hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500 transition-all text-right group"
          >
            <div className="flex items-center gap-3">
              <Search className="h-4 w-4 text-zinc-400 group-hover:text-red-600 transition-colors" />
              <span className="text-zinc-600 dark:text-zinc-400">
                چه چیزی می‌خواهید یاد بگیرید یا حل کنید؟ (CTR، تامبنیل، افت ویو...)
              </span>
            </div>
            <kbd className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-mono font-medium text-zinc-500 border border-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-400">
              Ctrl+K
            </kbd>
          </button>
        </div>
      </section>

      {/* 3 Major Entry Routes (Beginner, Problem Solver, Advanced) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Route 1: Beginner */}
        <div 
          onClick={() => onNavigate('docs/start/getting-started')}
          className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer group space-y-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 block mb-1">مسیر شروع</span>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              «از صفر شروع می‌کنم»
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            مدل ذهنی درست یوتیوب، انتخاب نیچ، ساخت امن کانال و شکستن سد کمال‌گرایی برای اولین ویدیو.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 pt-1">
            <span>ورود به راهنمای گام اول</span>
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Route 2: Problem Solver (YouTube Doctor) */}
        <div 
          onClick={() => onNavigate('docs/solve/solve-overview')}
          className="rounded-xl border border-red-200 bg-red-50/20 p-6 dark:border-red-900/40 dark:bg-red-950/10 hover:border-red-300 dark:hover:border-red-800 transition-all cursor-pointer group space-y-3 relative overflow-hidden"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-red-600 dark:text-red-400 block mb-1">دکتر یوتیوب</span>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
              «کانالم با مشکل روبرو شده»
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            عیب‌یابی تعاملی افت ویو، CTR پایین، ریزش ثانیه ۳۰، رکود کانال یا مسائل کپی‌رایت و درآمد.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400 pt-1">
            <span>شروع عیب‌یابی تعاملی</span>
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Route 3: Advanced Creator */}
        <div 
          onClick={() => onNavigate('docs/grow/algorithm-mental-model')}
          className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer group space-y-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 block mb-1">رشد حرفه‌ای</span>
            <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              «می‌خواهم حرفه‌ای مقیاس بگیرم»
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            درک عمیق شبکه‌های عصبی الگوریتم، سبد ۷ لایه درآمد، جذب اسپانسر، ساخت مینی‌سریال و تیم‌سازی.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 pt-1">
            <span>مشاهده راهنماهای پیشرفته</span>
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
          </div>
        </div>
      </section>

      {/* Creator Journey Pipeline */}
      <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
            چرخه عمر یک ویدیوی حرفه‌ای (The Creator Journey)
          </h2>
          <span className="text-xs text-zinc-400">۷ مرحله متوالی</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-xs">
          {[
            { step: '۱. استراتژی', slug: 'docs/build/niche-selection' },
            { step: '۲. خلق محتوا', slug: 'docs/create/script-writing' },
            { step: '۳. بسته‌بندی', slug: 'docs/package/packaging-strategy' },
            { step: '۴. انتشار فنی', slug: 'docs/publish/publishing-workflow' },
            { step: '۵. سنجش داده', slug: 'docs/measure/analytics-overview' },
            { step: '۶. رشد و توزیع', slug: 'docs/grow/algorithm-mental-model' },
            { step: '۷. درآمدزایی', slug: 'docs/monetize/monetization-stack' },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(item.slug)}
              className="p-3 rounded-lg border border-zinc-100 bg-zinc-50 hover:bg-red-50 hover:border-red-200 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800/80 transition-colors text-center"
            >
              <span className="font-semibold text-zinc-800 dark:text-zinc-200 block truncate">
                {item.step}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Visual Guides Showcase */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              راهنماهای بصری و مطالعات موردی
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              مستندسازی مبتنی بر نمونه‌های عینی تجهیزات، بسته‌بندی بصری و داشبورد داده‌ها
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('docs/package/thumbnail-design')}
            className="group rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden text-right hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-xs flex flex-col"
          >
            <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
              <img
                src="/src/assets/images/yt_thumbnail_concept_1791116686318.jpg"
                alt="طراحی تامبنیل RTL"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between space-y-1">
              <div>
                <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-semibold block">
                  PACKAGE // THUMBNAIL
                </span>
                <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  طراحی تامبنیل با خوانایی RTL
                </h3>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                کنتراست شدید، جهت نگاه به راست و آزمون مقیاس موبایل برای یوتیوب فارسی
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('docs/start/getting-started')}
            className="group rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden text-right hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-xs flex flex-col"
          >
            <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
              <img
                src="/src/assets/images/creator_studio_setup_1791116698645.jpg"
                alt="چیدمان استودیوی خانگی"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between space-y-1">
              <div>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold block">
                  START // SETUP
                </span>
                <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  راهنمای تجهیزات استودیوی خانگی
                </h3>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                چیدمان گوشی هوشمند، نور طبیعی و مدیریت آکوستیک بدون هزینه‌های سنگین
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('docs/measure/analytics-overview')}
            className="group rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden text-right hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-xs flex flex-col"
          >
            <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
              <img
                src="/src/assets/images/analytics_retention_visual_1791116711043.jpg"
                alt="معماری تحلیلی استودیو"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between space-y-1">
              <div>
                <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-semibold block">
                  MEASURE // ANALYTICS
                </span>
                <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  معماری آماری YouTube Studio
                </h3>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                چهار ستون Reach, Appeal, Retention و Conversion و خواندن نقاط افت
              </p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('docs/create/content-strategy')}
            className="group rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden text-right hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-xs flex flex-col"
          >
            <div className="aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
              <img
                src="/src/assets/images/creator_workflow_concept_1791116720800.jpg"
                alt="استراتژی محتوا و سناریو"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between space-y-1">
              <div>
                <span className="text-[10px] font-mono text-violet-600 dark:text-violet-400 font-semibold block">
                  CREATE // STRATEGY
                </span>
                <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  استراتژی محتوا و سناریونویسی
                </h3>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                سبد سه‌گانه محتوا، قلاب اولیه و ریتم گفتار محاوره‌ای در سناریوی فارسی
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
          سرفصل‌های پرمخاطب مستندات
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { title: 'طراحی تامبنیل RTL', desc: 'کنتراست، فونت فارسی ضخیم و آزمون اندازه کوچک', slug: 'docs/package/thumbnail-design' },
            { title: 'عنوان‌نویسی جذاب', desc: 'فرمول‌های روان‌شناسی کلیک بدون دروغ', slug: 'docs/package/title-crafting' },
            { title: 'تحلیل دقیق نسبت کلیک (CTR)', desc: 'تفسیر CTR بر اساس تفکیک منابع ورودی', slug: 'docs/measure/ctr-metric' },
            { title: 'مهندسی حفظ مخاطب (Retention)', desc: 'طراحی قلاب، حلقه‌های باز و شکاف ریتم', slug: 'docs/create/retention-engineering' },
            { title: 'مدل ذهنی الگوریتم', desc: 'سیستم توصیه‌گر بدون افسانه‌های نادرست', slug: 'docs/grow/algorithm-mental-model' },
            { title: 'استراتژی ویدیوی کوتاه (Shorts)', desc: 'متریک Viewed vs Swiped Away و اتصال به لانگ', slug: 'docs/grow/shorts-strategy' },
            { title: 'قوانین YPP و مانیتایز ایران', desc: 'شروط ۱۰۰۰ مشترک، ۴۰۰۰ ساعت و حساب ادسنس', slug: 'docs/monetize/ypp-requirements' },
            { title: 'مدیا کیت و اسپانسر', desc: 'تعرفه‌گذاری و مکاتبه رسمی با برندها', slug: 'docs/monetize/sponsorship-guide' },
          ].map((topic, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(topic.slug)}
              className="text-right p-4 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 transition-colors group space-y-1.5"
            >
              <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                {topic.title}
              </h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                {topic.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Common Problems Quick Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            مشکلات پرتکرار کانال‌های فارسی
          </h2>
          <button
            onClick={() => onNavigate('docs/solve/solve-overview')}
            className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium"
          >
            مشاهده همه در دکتر یوتیوب
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { title: 'ویدیوهایم بازدید نمی‌گیرند', problem: 'کمبود ایمپرشن و بی‌توجهی پلتفرم', slug: 'docs/solve/low-views' },
            { title: 'نسبت کلیک (CTR) بسیار پایین است', problem: 'ایمپرشن هست اما کسی کلیک نمی‌کند', slug: 'docs/solve/low-ctr' },
            { title: 'مخاطبان در ثانیه ۳۰ ویدیو را می‌بندند', problem: 'ریزش شدید قلاب و اینتروی طولانی', slug: 'docs/solve/low-retention' },
            { title: 'ویو دارم اما سابسکرایبر نه', problem: 'نقص در تبدیل و نبود وفاداری', slug: 'docs/solve/views-no-subscribers' },
            { title: 'رشد کانال متوقف شده است', problem: 'رکود عمیق و نیاز به ممیزی موضوعی', slug: 'docs/solve/channel-stagnation' },
            { title: 'کپی‌رایت، کلیم و استرایک', problem: 'رفع ادعاهای نادرست و محافظت از درآمد', slug: 'docs/solve/copyright-policies' },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(item.slug)}
              className="text-right p-4 rounded-xl border border-zinc-200 bg-white hover:border-red-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-red-900/50 transition-colors group space-y-1"
            >
              <span className="text-[11px] text-red-600 dark:text-red-400 font-medium block">
                علت و درمان:
              </span>
              <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {item.problem}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Visual Labs Showcase */}
      <section className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              آزمایشگاه‌ها و نمودارهای تعاملی
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              مدل‌های تحلیلی زنده برای درک ریاضی الگوریتم، نرخ تبدیل و رفتار ثانیه‌به‌ثانیه تماشاگران
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => onNavigate('docs/create/retention-engineering')}
            className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-red-400 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-all shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-red-600 dark:text-red-400 font-bold">LAB // RETENTION</span>
              <TrendingUp className="h-4 w-4 text-zinc-400 group-hover:text-red-500 transition-colors" />
            </div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400">
              نمودار تعاملی نگه‌داشت
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
              کالبدشکافی ثانیه‌به‌ثانیه ریزش ۳۰ ثانیه، شوک‌های ریتمی و پرتاب به ویدیوی بعد
            </p>
          </button>

          <button
            onClick={() => onNavigate('docs/measure/analytics-overview')}
            className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-blue-400 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-all shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-bold">LAB // FUNNEL</span>
              <BarChart3 className="h-4 w-4 text-zinc-400 group-hover:text-blue-500 transition-colors" />
            </div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
              شبیه‌ساز قیف تبدیل و درآمد
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
              سنجش اثر اهرم‌های CTR و نگه‌داشت بر جهش تصاعدی ویو، مشترکان و سود دلاری
            </p>
          </button>

          <button
            onClick={() => onNavigate('docs/build/niche-selection')}
            className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-emerald-400 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-all shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">LAB // MATRIX</span>
              <Compass className="h-4 w-4 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
            </div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
              ماتریس ۴ گانه انتخاب نیچ
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
              نقشه تقاضا در برابر رقابت برای کشف مناطق اقیانوس آبی و پیش‌بینی CPM
            </p>
          </button>

          <button
            onClick={() => onNavigate('docs/grow/algorithm-mental-model')}
            className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-violet-400 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-all shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-violet-600 dark:text-violet-400 font-bold">LAB // NEURAL</span>
              <Sparkles className="h-4 w-4 text-zinc-400 group-hover:text-violet-500 transition-colors" />
            </div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400">
              شبکه عصبی سیستم توصیه‌گر
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
              مدل ریاضی دو مرحله‌ای Candidate Generation و Ranking گوگل
            </p>
          </button>
        </div>
      </section>

      {/* Tooling & Resources Showcase */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => onNavigate('docs/resources/decision-trees')}
          className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-colors"
        >
          <GitBranch className="h-5 w-5 text-zinc-500 group-hover:text-red-600 dark:text-zinc-400 transition-colors" />
          <h3 className="text-xs font-bold text-zinc-900 dark:text-white">درخت‌های تصمیم تعاملی</h3>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            عیب‌یابی پله‌به‌پله شاخه‌های ریتنشن و ایمپرشن
          </p>
        </button>

        <button
          onClick={() => onNavigate('docs/resources/checklists')}
          className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-colors"
        >
          <CheckSquare className="h-5 w-5 text-zinc-500 group-hover:text-red-600 dark:text-zinc-400 transition-colors" />
          <h3 className="text-xs font-bold text-zinc-900 dark:text-white">چک‌لیست‌های ذخیره‌ساز</h3>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            چک‌لیست ضبط، بسته‌بندی، آپلود و ممیزی ماهانه
          </p>
        </button>

        <button
          onClick={() => onNavigate('docs/resources/templates')}
          className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-colors"
        >
          <FileText className="h-5 w-5 text-zinc-500 group-hover:text-red-600 dark:text-zinc-400 transition-colors" />
          <h3 className="text-xs font-bold text-zinc-900 dark:text-white">قالب‌های آماده کپی</h3>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            بریف ویدیو، سناریوی ۵ بخشی، ایمیل اسپانسر
          </p>
        </button>

        <button
          onClick={() => onNavigate('docs/resources/analytics-demo')}
          className="p-4 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 text-right space-y-2 group transition-colors"
        >
          <BarChart3 className="h-5 w-5 text-zinc-500 group-hover:text-red-600 dark:text-zinc-400 transition-colors" />
          <h3 className="text-xs font-bold text-zinc-900 dark:text-white">شبیه‌ساز آنالیتیکس</h3>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            آزمایشگاه داده و مقایسه سناریوهای استودیو
          </p>
        </button>
      </section>

      {/* Footer Quote / Identity */}
      <footer className="pt-10 pb-6 border-t border-zinc-200 dark:border-zinc-800 text-center space-y-2">
        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          YouTube Docs — سیستم عامل یوتیوبرهای فارسی‌زبان
        </p>
        <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
          توسعه‌یافته برای ارتقای استانداردهای تولید محتوا، استراتژی و اقتصاد رسانه‌ای تولیدکنندگان فارسی در سراسر جهان
        </p>
      </footer>
    </div>
  );
};
