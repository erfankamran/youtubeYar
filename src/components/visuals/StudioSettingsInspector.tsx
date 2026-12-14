import React, { useState } from 'react';
import { Settings, ShieldCheck, CheckCircle2, AlertTriangle, Eye, Sliders, Info, ExternalLink } from 'lucide-react';
import { ytStudioSettingsMockup, ytCopyrightChecksScreen } from '../../assets/images';

interface SettingTab {
  id: string;
  name: string;
  category: string;
}

export const StudioSettingsInspector: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('channel');

  const tabs: SettingTab[] = [
    { id: 'channel', name: 'تنظیمات کانال (Channel)', category: 'General' },
    { id: 'upload_defaults', name: 'پیش‌فرض‌های آپلود (Upload Defaults)', category: 'Publishing' },
    { id: 'checks', name: 'مرحله Checks و کپی‌رایت', category: 'Verification' },
    { id: 'features', name: 'سطوح دسترسی (Feature Eligibility)', category: 'Security' },
  ];

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Settings className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              اسکرین‌شات و شبیه‌ساز تنظیمات YouTube Studio
            </h3>
            <span className="text-[11px] text-zinc-400">
              راهنمای گام‌به‌گام پیکربندی تنظیمات حیاتی کانال، زبان ویدیو، پیش‌فرض‌ها و ممیزی کپی‌رایت
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          STUDIO_SETTINGS_INSPECTOR
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-red-600 text-white font-bold shadow-xs'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab 1: Channel Settings */}
      {activeTab === 'channel' && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 relative aspect-16/9 max-h-[320px]">
            <img
              src={ytStudioSettingsMockup}
              alt="تنظیمات کانال در استودیو"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs text-zinc-200 font-mono">
                STUDIO // CHANNEL_SETTINGS // ADVANCED_MODE
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>کشور اقامت (Country of Residence): ترکیه / امارات / آلمان</span>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-[11px]">
                ایران در لیست کشورهای واجد شرایط درآمدزایی (YPP) نیست. تنظیم کشور روی یک کشور واسط مطمئن الزامی است و تاثیری در زبان پیشنهاد ویدیوها ندارد.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-amber-200 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/20 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                <span>محتوای کودکان (Made for Kids): گزینه «No»</span>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-[11px]">
                اگر اشتباهاً روی «Yes» بگذارید، کامنت‌ها بسته می‌شود، نوتیفیکیشن زنگوله قطع شده و تبلیغات هدفمند (۸۰٪ درآمد) غیرفعال می‌گردد.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Upload Defaults */}
      {activeTab === 'upload_defaults' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 space-y-3 text-xs">
            <h4 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sliders className="h-4 w-4 text-red-600" />
              <span>تنظیمات ثابت بارگذاری (Upload Defaults Checklist)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 block">حالت نمایش پیش‌فرض (Visibility):</span>
                <span className="text-red-600 dark:text-red-400 font-mono font-bold">Unlisted (غیرعمومی)</span>
                <p className="text-zinc-500 dark:text-zinc-400">فرصت برای پردازش کیفیت 4K و تست بدون ریسک</p>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 block">زبان ویدیو و زیرنویس (Video Language):</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Persian (فارسی)</span>
                <p className="text-zinc-500 dark:text-zinc-400">شناسایی مستقیم ویدیو توسط هوش مصنوعی زیرنویس گوگل</p>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 block">لایسنس (License):</span>
                <span className="text-zinc-700 dark:text-zinc-300 font-bold">Standard YouTube License</span>
                <p className="text-zinc-500 dark:text-zinc-400">محافظت قانونی در برابر بازنشر غیرمجاز محتوا</p>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200 block">دسته‌بندی (Category):</span>
                <span className="text-zinc-700 dark:text-zinc-300 font-bold">متناسب با نیچ (Science & Tech / Education)</span>
                <p className="text-zinc-500 dark:text-zinc-400">سیگنال اولیه برای فاز Candidate Generation</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Checks & Verification */}
      {activeTab === 'checks' && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 relative aspect-16/9 max-h-[320px]">
            <img
              src={ytCopyrightChecksScreen}
              alt="مرحله Checks در استودیو"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>CHECKS_PASSED // NO_COPYRIGHT_ISSUES_FOUND</span>
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 space-y-2 text-xs">
            <h4 className="font-bold text-zinc-900 dark:text-white">
              چرا باید تا پایان ۱۰۰٪ مرحله Checks صبر کنید؟
            </h4>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-[11px]">
              مرحله Checks از دو هوش مصنوعی مجزا تشکیل شده است: Content ID برای ردیابی کپی‌رایت موسیقی و تصاویر، و Ad Suitability برای تایید سازگاری محتوا با موازین تبلیغ‌دهندگان. اگر قبل از سبز شدن تیک این دو بخش ویدیو را پابلیک کنید، ممکن است تا ساعت‌ها مانیتایز و توزیع آن متوقف بماند.
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: Features Eligibility */}
      {activeTab === 'features' && (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-zinc-900 dark:text-white">۱. قابلیت‌های استاندارد (Standard Features)</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">فعال به محض ساخت</span>
            </div>
            <p className="text-[11px] text-zinc-500">آپلود ویدیو، ساخت پلی‌لیست و افزودن همکار.</p>
          </div>

          <div className="p-3.5 rounded-lg border border-blue-200 dark:border-blue-900/40 bg-blue-50/40 dark:bg-blue-950/20 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-blue-950 dark:text-blue-200">۲. قابلیت‌های میانی (Intermediate Features)</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold font-mono">تایید پیامکی شماره تلفن</span>
            </div>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
              آپلود ویدیوهای بیش از ۱۵ دقیقه، <strong>امکان گذاشتن تامبنیل اختصاصی (Custom Thumbnails)</strong> و لایو استریم. بدون این مرحله عملاً نمی‌توانید تامبنیل بگذارید!
            </p>
          </div>

          <div className="p-3.5 rounded-lg border border-violet-200 dark:border-violet-900/40 bg-violet-50/40 dark:bg-violet-950/20 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-violet-950 dark:text-violet-200">۳. قابلیت‌های پیشرفته (Advanced Features)</span>
              <span className="text-violet-600 dark:text-violet-400 font-bold font-mono">تایید ویدیویی چهره یا گذر زمان</span>
            </div>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
              امکان اپلای برای مانیتایز و شراکت یوتیوب (YPP)، لینک گذاشتن در توضیحات ویدیو و پین کردن کامنت‌ها.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
