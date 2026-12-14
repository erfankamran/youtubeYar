import { MainCategory, ContentType } from '../types/docs';

export interface NavItem {
  id: string;
  slug: string;
  title: string;
  category: MainCategory;
  type: ContentType;
  badge?: string;
  isSpecial?: boolean;
}

export interface NavCategory {
  key: MainCategory;
  titleFa: string;
  descriptionFa: string;
  iconName: string;
  items: NavItem[];
}

export const CATEGORY_MAP: Record<MainCategory, { titleFa: string; color: string }> = {
  start: { titleFa: 'شروع', color: 'emerald' },
  build: { titleFa: 'ساخت و بنیان', color: 'blue' },
  create: { titleFa: 'خلق و سناریو', color: 'violet' },
  package: { titleFa: 'بسته‌بندی', color: 'amber' },
  publish: { titleFa: 'انتشار', color: 'teal' },
  measure: { titleFa: 'سنجش و تحلیل', color: 'indigo' },
  grow: { titleFa: 'رشد و توزیع', color: 'rose' },
  monetize: { titleFa: 'کسب درآمد', color: 'green' },
  solve: { titleFa: 'حل مسئله (دکتر یوتیوب)', color: 'red' },
  reference: { titleFa: 'مرجع مفاهیم', color: 'slate' },
  resources: { titleFa: 'ابزارها و منابع', color: 'cyan' },
};

export const CONTENT_TYPE_LABELS: Record<ContentType, { labelFa: string; enName: string }> = {
  guide: { labelFa: 'راهنما', enName: 'Guide' },
  reference: { labelFa: 'مرجع', enName: 'Reference' },
  problem: { labelFa: 'حل مسئله', enName: 'Problem' },
  workflow: { labelFa: 'فرایند اجرایی', enName: 'Workflow' },
  playbook: { labelFa: 'پلی‌بوک', enName: 'Playbook' },
  checklist: { labelFa: 'چک‌لیست', enName: 'Checklist' },
  template: { labelFa: 'قالب خام', enName: 'Template' },
  glossary: { labelFa: 'واژه‌نامه', enName: 'Glossary' },
};

export const NAVIGATION_TREE: NavCategory[] = [
  {
    key: 'start',
    titleFa: 'شروع',
    descriptionFa: 'ورود اصولی به اکوسیستم یوتیوب از صفر',
    iconName: 'Compass',
    items: [
      { id: 'getting-started', slug: 'docs/start/getting-started', title: 'راهنمای گام اول یوتیوب', category: 'start', type: 'guide' },
      { id: 'youtube-fundamentals', slug: 'docs/start/youtube-fundamentals', title: 'مدل ذهنی پلتفرم یوتیوب', category: 'start', type: 'guide' },
      { id: 'first-channel', slug: 'docs/start/first-channel', title: 'ساخت و پیکربندی کانال اول', category: 'start', type: 'workflow' },
      { id: 'first-video', slug: 'docs/start/first-video', title: 'تولید و انتشار اولین ویدیو', category: 'start', type: 'workflow' },
    ],
  },
  {
    key: 'build',
    titleFa: 'ساخت و بنیان',
    descriptionFa: 'استراتژی، نیچ و مهندسی جایگاه کانال',
    iconName: 'Layers',
    items: [
      { id: 'niche-selection', slug: 'docs/build/niche-selection', title: 'فرمول انتخاب نیچ پایدار', category: 'build', type: 'playbook' },
      { id: 'audience-strategy', slug: 'docs/build/audience-strategy', title: 'شناخت و پرسونا مخاطب فارسی', category: 'build', type: 'guide' },
      { id: 'positioning', slug: 'docs/build/positioning', title: 'جایگاه‌یابی و ارزش متمایز', category: 'build', type: 'guide' },
      { id: 'channel-branding', slug: 'docs/build/channel-branding', title: 'هویت بصری و معماری کانال', category: 'build', type: 'guide' },
    ],
  },
  {
    key: 'create',
    titleFa: 'خلق و سناریو',
    descriptionFa: 'پژوهش، فیلم‌نامه و طراحی حفظ مخاطب',
    iconName: 'PenTool',
    items: [
      { id: 'content-strategy', slug: 'docs/create/content-strategy', title: 'استراتژی محتوا و ستون‌ها', category: 'create', type: 'guide' },
      { id: 'idea-engine', slug: 'docs/create/idea-engine', title: 'موتور ایده‌پردازی و فیلتر ایده', category: 'create', type: 'workflow' },
      { id: 'research-system', slug: 'docs/create/research-system', title: 'سیستم پژوهش و اعتبارسنجی', category: 'create', type: 'workflow' },
      { id: 'script-writing', slug: 'docs/create/script-writing', title: 'سناریونویسی محاوره‌ای و ریتم', category: 'create', type: 'playbook' },
      { id: 'retention-engineering', slug: 'docs/create/retention-engineering', title: 'مهندسی حفظ مخاطب (Retention)', category: 'create', type: 'guide' },
    ],
  },
  {
    key: 'package',
    titleFa: 'بسته‌بندی',
    descriptionFa: 'زوج حیاتی عنوان و تامبنیل',
    iconName: 'Sparkles',
    items: [
      { id: 'packaging-strategy', slug: 'docs/package/packaging-strategy', title: 'اصول استراتژیک بسته‌بندی', category: 'package', type: 'guide' },
      { id: 'thumbnail-design', slug: 'docs/package/thumbnail-design', title: 'طراحی تامبنیل با خوانایی RTL', category: 'package', type: 'playbook' },
      { id: 'title-crafting', slug: 'docs/package/title-crafting', title: 'عنوان‌نویسی بدون کلیک‌بیت کاذب', category: 'package', type: 'playbook' },
      { id: 'description-metadata', slug: 'docs/package/description-metadata', title: 'توضیحات، سئو و حقیقت تگ‌ها', category: 'package', type: 'guide' },
    ],
  },
  {
    key: 'publish',
    titleFa: 'انتشار',
    descriptionFa: 'عملیات آپلود، زمان‌بندی و تنظیمات فنی',
    iconName: 'UploadCloud',
    items: [
      { id: 'publishing-workflow', slug: 'docs/publish/publishing-workflow', title: 'فرایند استاندارد انتشار ویدیو', category: 'publish', type: 'workflow' },
      { id: 'playlists-series', slug: 'docs/publish/playlists-series', title: 'پلی‌لیست‌ها و توالی تماشا', category: 'publish', type: 'guide' },
      { id: 'cards-end-screens', slug: 'docs/publish/cards-end-screens', title: 'کارت‌ها و صفحات پایانی (End Screen)', category: 'publish', type: 'guide' },
    ],
  },
  {
    key: 'measure',
    titleFa: 'سنجش و تحلیل',
    descriptionFa: 'داده‌ها، سیگنال‌ها و خواندن آنالیتیکس',
    iconName: 'BarChart3',
    items: [
      { id: 'analytics-overview', slug: 'docs/measure/analytics-overview', title: 'معماری آماری YouTube Studio', category: 'measure', type: 'reference' },
      { id: 'ctr-metric', slug: 'docs/measure/ctr-metric', title: 'تحلیل دقیق نسبت کلیک (CTR)', category: 'measure', type: 'reference' },
      { id: 'retention-metric', slug: 'docs/measure/retention-metric', title: 'کالبدشکافی افت نمودار Retention', category: 'measure', type: 'reference' },
      { id: 'traffic-sources', slug: 'docs/measure/traffic-sources', title: 'درک منابع ترافیک (Browse, Suggested...)', category: 'measure', type: 'reference' },
    ],
  },
  {
    key: 'grow',
    titleFa: 'رشد و توزیع',
    descriptionFa: 'سازوکار توصیه‌گر، شورتس و چرخه بازگشت',
    iconName: 'TrendingUp',
    items: [
      { id: 'algorithm-mental-model', slug: 'docs/grow/algorithm-mental-model', title: 'مدل ذهنی الگوریتم (بدون افسانه)', category: 'grow', type: 'guide' },
      { id: 'shorts-strategy', slug: 'docs/grow/shorts-strategy', title: 'استراتژی Shorts و پل ویدیوی بلند', category: 'grow', type: 'playbook' },
      { id: 'community-live', slug: 'docs/grow/community-live', title: 'تب کامیونیتی و پخش زنده (Live)', category: 'grow', type: 'guide' },
    ],
  },
  {
    key: 'monetize',
    titleFa: 'کسب درآمد',
    descriptionFa: 'سبد درآمدی، اسپانسر و یوتیوبرهای ایرانی',
    iconName: 'DollarSign',
    items: [
      { id: 'monetization-stack', slug: 'docs/monetize/monetization-stack', title: 'سبد ۷ لایه درآمد یوتیوب', category: 'monetize', type: 'guide' },
      { id: 'ypp-requirements', slug: 'docs/monetize/ypp-requirements', title: 'قوانین YPP و راهکارهای داخل ایران', category: 'monetize', type: 'reference' },
      { id: 'sponsorship-guide', slug: 'docs/monetize/sponsorship-guide', title: 'مدیا کیت و جذب اسپانسر', category: 'monetize', type: 'playbook' },
    ],
  },
  {
    key: 'solve',
    titleFa: 'حل مسئله (دکتر یوتیوب)',
    descriptionFa: 'عیب‌یابی تخصصی بحران‌ها و افت آمار کانال',
    iconName: 'Stethoscope',
    items: [
      { id: 'solve-overview', slug: 'docs/solve/solve-overview', title: 'سیستم تعاملی دکتر یوتیوب', category: 'solve', type: 'problem', badge: 'تعاملی', isSpecial: true },
      { id: 'low-views', slug: 'docs/solve/low-views', title: 'ویدیوهایم بازدید نمی‌گیرند', category: 'solve', type: 'problem' },
      { id: 'low-ctr', slug: 'docs/solve/low-ctr', title: 'نسبت کلیک (CTR) بسیار پایین است', category: 'solve', type: 'problem' },
      { id: 'low-retention', slug: 'docs/solve/low-retention', title: 'مخاطبان در ثانیه ۳۰ ویدیو را می‌بندند', category: 'solve', type: 'problem' },
      { id: 'views-no-subscribers', slug: 'docs/solve/views-no-subscribers', title: 'ویو دارم اما سابسکرایبر اضافه نمی‌شود', category: 'solve', type: 'problem' },
      { id: 'channel-stagnation', slug: 'docs/solve/channel-stagnation', title: 'رشد کانال کاملاً متوقف شده است', category: 'solve', type: 'problem' },
      { id: 'shorts-vs-long', slug: 'docs/solve/shorts-vs-long', title: 'شورتس بازدید دارد اما ویدیوی بلند خیر', category: 'solve', type: 'problem' },
      { id: 'copyright-policies', slug: 'docs/solve/copyright-policies', title: 'کپی‌رایت، کلیم، استرایک و رفع ابهام', category: 'solve', type: 'problem' },
    ],
  },
  {
    key: 'reference',
    titleFa: 'مرجع مفاهیم',
    descriptionFa: 'تعاریف ساختاریافته و واژه‌نامه تخصصی',
    iconName: 'BookOpen',
    items: [
      { id: 'reference-entities', slug: 'docs/reference/reference-entities', title: 'موجودیت‌های یوتیوب (Entities)', category: 'reference', type: 'reference' },
      { id: 'reference-metrics', slug: 'docs/reference/reference-metrics', title: 'تمام متریک‌های آنالیتیکس به زبان ساده', category: 'reference', type: 'reference' },
      { id: 'reference-traffic', slug: 'docs/reference/reference-traffic', title: 'فرهنگ انواع ورودی ترافیک', category: 'reference', type: 'reference' },
      { id: 'glossary', slug: 'docs/reference/glossary', title: 'واژه‌نامه تخصصی اصطلاحات یوتیوب', category: 'reference', type: 'glossary', badge: 'A-Z' },
    ],
  },
  {
    key: 'resources',
    titleFa: 'ابزارها و منابع',
    descriptionFa: 'درخت‌های تصمیم، چک‌لیست‌ها و قالب‌ها',
    iconName: 'FolderKanban',
    items: [
      { id: 'decision-trees', slug: 'docs/resources/decision-trees', title: 'درخت‌های تصمیم‌گیری عیب‌یابی', category: 'resources', type: 'workflow', badge: 'تعاملی' },
      { id: 'roadmaps', slug: 'docs/resources/roadmaps', title: 'نقشه‌های راه (از صفر تا ۱۰۰ هزار)', category: 'resources', type: 'playbook' },
      { id: 'checklists', slug: 'docs/resources/checklists', title: 'چک‌لیست‌های تعاملی تولید و انتشار', category: 'resources', type: 'checklist', badge: 'ذخیره‌ساز' },
      { id: 'templates', slug: 'docs/resources/templates', title: 'قالب‌های آماده بریف و سناریو', category: 'resources', type: 'template' },
      { id: 'analytics-demo', slug: 'docs/resources/analytics-demo', title: 'شبیه‌ساز تحلیلی استودیو (Dashboard)', category: 'resources', type: 'reference', badge: 'شبیه‌ساز' },
      { id: 'post-mortem', slug: 'docs/resources/post-mortem', title: 'چارچوب کالبدشکافی ویدیو (Post-Mortem)', category: 'resources', type: 'playbook' },
    ],
  },
];
