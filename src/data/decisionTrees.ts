import { DecisionTree } from '../types/docs';

export const DECISION_TREES: DecisionTree[] = [
  {
    id: 'tree-low-views',
    title: 'ریشه‌یابی و عیب‌یابی بازدید پایین ویدیو',
    description: 'تحلیل گام‌به‌گام برای کشف اینکه آیا مشکل از بسته‌بندی، ایده محتوا یا الگوریتم توصیه‌گر است.',
    category: 'رشد و بازدید',
    rootNodeId: 'node-impressions',
    nodes: {
      'node-impressions': {
        id: 'node-impressions',
        question: 'وضعیت تعداد نمایش تامبنیل (Impressions) در استودیو چگونه است؟',
        description: 'در بخش Analytics -> Reach ویدیوی خود، نمودار Impressions را نسبت به سایر ویدیوهای کانال بسنجید.',
        options: [
          {
            label: 'ایمپرشن بسیار پایین است (کمتر از ۱۰۰ تا ۵۰۰ بار دیده شده)',
            sublabel: 'یوتیوب حتی تامبنیل را به افراد نشان نداده است',
            nextNodeId: 'node-low-imp-cause',
          },
          {
            label: 'ایمپرشن طبیعی یا بالاست (بیش از ۱۰۰۰ تا ۵۰۰۰ بار نمایش)',
            sublabel: 'یوتیوب ویدیو را نشان داده اما کسی کلیک نکرده یا سریع رفته است',
            nextNodeId: 'node-check-ctr',
          },
          {
            label: 'ساعت‌های اول عالی بود، سپس ناگهان متوقف شد',
            sublabel: 'نمودار با شیب تند بالا رفت و بعد شبیه خط صاف افقی شد',
            nextNodeId: 'node-cliff-drop',
          },
        ],
      },
      'node-low-imp-cause': {
        id: 'node-low-imp-cause',
        question: 'موضوع ویدیو چقدر در میان مخاطبان هدف تقاضای واقعی دارد؟',
        description: 'آیا موضوعی بسیار شخصی یا خارج از نیچ کانال بوده است؟',
        options: [
          {
            label: 'موضوع کاملاً خارج از نیچ همیشگی کانال است',
            isResult: true,
            result: {
              title: 'ناهماهنگی موضوع با مخاطب قدیمی (Audience Mismatch)',
              problemCode: 'DISCOVERY_NICHE_MISMATCH',
              diagnosis: 'مخاطبان ثابت کانال به این موضوع نامربوط واکنش نشان نداده‌اند و در نتیجه سیستم تست ویدیو برای مخاطبان جدید را متوقف کرده است.',
              actions: [
                'ویدیو را حذف نکنید؛ اما ویدیوی بعدی را دقیقاً در هسته اصلی نیچ کانال بسازید.',
                'اگر تصمیم به تغییر نیچ دارید، باید صبور باشید تا سیستم هسته جدید مخاطبان را بیابد.',
              ],
              recommendedDocSlug: 'docs/build/niche-selection',
              recommendedDocTitle: 'فرمول انتخاب نیچ پایدار',
            },
          },
          {
            label: 'موضوع در نیچ است، اما عنوانی بسیار مبهم دارد',
            isResult: true,
            result: {
              title: 'سیگنال ناکافی جستجو و کشف (Discovery Deficit)',
              problemCode: 'METADATA_OBSCURITY',
              diagnosis: 'الگوریتم نمی‌داند این ویدیو به درد چه کسانی می‌خورد چون عنوان و توضیحات فاقد کلمات کلیدی مشخص و هویت موضوعی هستند.',
              actions: [
                'عنوان را بازنویسی کنید و نام اصلی موضوع/ابزار را در ۵ کلمه اول بگنجانید.',
                '۳ خط اول دیسکریپشن را با خلاصه موضوع به‌روزرسانی کنید.',
              ],
              recommendedDocSlug: 'docs/package/title-crafting',
              recommendedDocTitle: 'عنوان‌نویسی بدون کلیک‌بیت کاذب',
            },
          },
        ],
      },
      'node-check-ctr': {
        id: 'node-check-ctr',
        question: 'درصد نسبت کلیک (CTR) این ویدیو چقدر است؟',
        description: 'میانگین CTR کانال‌های نرمال بین ۳٪ تا ۸٪ در صفحه خانگی است.',
        options: [
          {
            label: 'سی‌تی‌آر بسیار پایین است (کمتر از ۲.۵٪ تا ۳٪)',
            isResult: true,
            result: {
              title: 'بحران بسته‌بندی و تامبنیل (Packaging Failure)',
              problemCode: 'LOW_CTR_BOTTLENECK',
              diagnosis: 'افراد زیادی تامبنیل را در صفحه اصلی دیده‌اند، اما تامبنیل یا عنوان نتوانسته کنجکاوی کافی برای کلیک ایجاد کند.',
              actions: [
                'طراحی یک تامبنیل کاملاً جدید با رنگ متفاوت، سوژه بزرگ‌تر و حداکثر ۲ کلمه متن خوانا.',
                'تغییر عنوان به ساختاری جذاب‌تر و کوتاه‌تر.',
                'اجرای تست تغییر تامبنیل و بررسی CTR پس از ۲۴ ساعت.',
              ],
              recommendedDocSlug: 'docs/package/thumbnail-design',
              recommendedDocTitle: 'طراحی تامبنیل با خوانایی RTL',
            },
          },
          {
            label: 'سی‌تی‌آر خوب یا عالی است (بالای ۶٪ تا ۱۰٪)',
            nextNodeId: 'node-check-retention',
          },
        ],
      },
      'node-check-retention': {
        id: 'node-check-retention',
        question: 'درصد نگه‌داشت مخاطب (Average Percentage Viewed) چقدر است؟',
        options: [
          {
            label: 'ریزش شدید در ثانیه ۳۰ رخ داده و میانگین زیر ۲۵٪ است',
            isResult: true,
            result: {
              title: 'شکاف عمیق وعده و عمل (Promise-Content Mismatch)',
              problemCode: 'RETENTION_COLLAPSE',
              diagnosis: 'مخاطبان با اشتیاق کلیک کرده‌اند (به دلیل تامبنیل جذاب)، اما شروع ویدیو ناامیدکننده، کند یا فاقد پاسخ به وعده بوده است.',
              actions: [
                'در ویدیوهای بعدی، اینترو و سلام طولانی را حذف کنید.',
                'در ۵ ثانیه اول صریحاً اعلام کنید که وعده تامبنیل دقیقاً در چه مراحلی ارائه خواهد شد.',
              ],
              recommendedDocSlug: 'docs/solve/low-retention',
              recommendedDocTitle: 'مخاطبان در ثانیه ۳۰ ویدیو را می‌بندند',
            },
          },
          {
            label: 'نگه‌داشت مخاطب هم عالی است (بالای ۴۵٪ تا ۵۵٪)',
            isResult: true,
            result: {
              title: 'ویدیو در حال پردازش و ارزیابی عمیق (Audience Expansion Stage)',
              problemCode: 'POSITIVE_EXPANSION',
              diagnosis: 'همه سیگنال‌ها مثبت است! یوتیوب در حال تست این ویدیو برای دسته‌های بزرگ‌تری از مخاطبان است. در این مرحله نباید دستپاچه شوید.',
              actions: [
                'دست به عنوان و تامبنیل نزنید.',
                'یک کامنت سنجاق‌شده جذاب اضافه کنید تا نرخ تعامل کامنت‌ها بالاتر رود.',
                'ویدیوی مرتبط بعدی را طراحی کنید تا از این موج بازدید بهره‌برداری شود.',
              ],
              recommendedDocSlug: 'docs/publish/playlists-series',
              recommendedDocTitle: 'پلی‌لیست‌ها و توالی تماشا',
            },
          },
        ],
      },
      'node-cliff-drop': {
        id: 'node-cliff-drop',
        question: 'آیا بازدیدها عمدتاً از نوتیفیکیشن مشترکین بوده یا از صفحه اصلی؟',
        options: [
          {
            label: 'بیشتر مشترکان قدیمی دیدند و تمام شد',
            isResult: true,
            result: {
              title: 'اشباع در دایره مشترکین بدون جذابیت برای مخاطب غریبه (Core Trap)',
              problemCode: 'NON_CORE_REJECTION',
              diagnosis: 'ویدیو فقط برای طرفداران دوآتشه جالب بوده است اما وقتی به صفحه اصلی برای افراد غریبه فرستاده شده، کلیک پایینی دریافت کرده است.',
              actions: [
                'برای ویدیوهای بعدی، موضوعاتی با جذابیت فراتر از مشترکان فعلی انتخاب کنید.',
                'بسته‌بندی را طوری طراحی کنید که بدون شناختن شما هم کنجکاوکننده باشد.',
              ],
              recommendedDocSlug: 'docs/create/content-strategy',
              recommendedDocTitle: 'استراتژی محتوا و ستون‌ها',
            },
          },
        ],
      },
    },
  },
  {
    id: 'tree-low-retention',
    title: 'عیب‌یابی ریزش ثانیه‌های اول ویدیو (Drop-off Tree)',
    description: 'شناسایی و درمان نقاط افت نمودار تماشا در ۳۰ ثانیه آغازین فیلم.',
    category: 'کیفیت محتوا',
    rootNodeId: 'node-hook-audit',
    nodes: {
      'node-hook-audit': {
        id: 'node-hook-audit',
        question: 'در ۱۰ ثانیه ابتدایی ویدیوی شما چه اتفاقی می‌افتد؟',
        options: [
          {
            label: 'لوگو، انیمیشن معرفی کانال یا موزیک تیتراژ پخش می‌شود',
            isResult: true,
            result: {
              title: 'سندرم اینتروی منسوخ‌شده (Outdated Intro)',
              problemCode: 'INTRO_FRICTION',
              diagnosis: 'مخاطب سال ۲۰۲۶ هیچ صبری برای دیدن انیمیشن ۵ ثانیه‌ای کانال شما ندارد. او ثانیه به ثانیه در حال قضاوت است.',
              actions: [
                'اینتروی آماده و تیتراژ را کاملاً از ویدیوهای آینده حذف کنید.',
                'شروع مستقیم با یک جمله سوالی یا اتفاق تصویری پرانرژی.',
              ],
              recommendedDocSlug: 'docs/create/script-writing',
              recommendedDocTitle: 'سناریونویسی محاوره‌ای و ریتم',
            },
          },
          {
            label: 'احوالپرسی طولانی، درخواست سابسکرایب و توضیح درباره ضبط',
            isResult: true,
            result: {
              title: 'تأخیر در ارزش‌رسانی (Value Delay)',
              problemCode: 'EARLY_BEGGING',
              diagnosis: 'درخواست سابسکرایب قبل از ارائه هیچ ارزشی، باعث دلسردی مخاطب جدید می‌شود.',
              actions: [
                'درخواست سابسکرایب را به دقیقه ۳ به بعد و زمانی که یک نکته ناب گفتید موکول کنید.',
                'به جای «امیدوارم حالتون خوب باشه»، بگویید «در این ویدیو قرار است یک مشکل بزرگ را حل کنیم».',
              ],
              recommendedDocSlug: 'docs/solve/low-retention',
              recommendedDocTitle: 'مخاطبان در ثانیه ۳۰ ویدیو را می‌بندند',
            },
          },
          {
            label: 'مستقیماً به موضوع اشاره می‌شود اما مخاطب باز هم می‌رود',
            isResult: true,
            result: {
              title: 'یکنواختی بصری یا صدای نامطلوب (Audio/Visual Monotony)',
              problemCode: 'SENSORY_FATIGUE',
              diagnosis: 'تصویر ثابت بدون تغییر زاویه، صدای پر از نویز یا لحن یکنواخت گوینده باعث کاهش دوپامین و خستگی سریع تماشاگر می‌شود.',
              actions: [
                'هر ۷ ثانیه از یک زوم ملایم (Punch in / Punch out) یا کات استفاده کنید.',
                'کیفیت صدا را با استفاده از پاپ‌فیلتر و اکولایزر شفاف‌تر کنید.',
              ],
              recommendedDocSlug: 'docs/create/retention-engineering',
              recommendedDocTitle: 'مهندسی حفظ مخاطب (Retention)',
            },
          },
        ],
      },
    },
  },
];
