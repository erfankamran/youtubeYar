import React, { useState } from 'react';
import { Mic, Volume2, Sliders, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { ytAudioWaveformMastering } from '../../assets/images';

interface PresetOption {
  id: string;
  name: string;
  lufs: string;
  eqNotes: string;
  compressorRatio: string;
  description: string;
}

export const AudioMasteringLab: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>('talking_head');

  const presets: PresetOption[] = [
    {
      id: 'talking_head',
      name: 'ویدیوهای آموزشی و سخنگو (Talking Head)',
      lufs: '-14.0 LUFS',
      eqNotes: 'High-pass filter روی ۸۰ هرتز + تقویت جزئی فرکانس ۳ تا ۵ کیلوهرتز برای شفافیت کلام فارسی',
      compressorRatio: '3:1 با Attack متوسط',
      description: 'استاندارد مرجع برای یوتیوب. بلندی صدا بدون دیستورت شدن و کاهش نویز بم محیط.',
    },
    {
      id: 'podcast',
      name: 'پادکست و مصاحبه دو نفره',
      lufs: '-15.5 LUFS',
      eqNotes: 'De-esser روی ۶ تا ۷ کیلوهرتز برای مهار صدای «س» و «ش» + اکولایزر گرم در فرکانس ۲۰۰ هرتز',
      compressorRatio: '2.5:1 ملایم',
      description: 'حفظ پویایی طبیعی لحن گفتگو و هم‌تراز کردن بلندی صدای دو گوینده مختلف.',
    },
    {
      id: 'gaming_reaction',
      name: 'گیمینگ و ویدیوهای ری‌اکشن پرهیجان',
      lufs: '-14.0 LUFS',
      eqNotes: 'محدودکننده سریع (Fast Limiter) در سقف منفی یک دسی‌بل (-1 dB True Peak)',
      compressorRatio: '4:1 همراه با Sidechain برای فروکش صدای بازی هنگام صحبت',
      description: 'جلوگیری کامل از بریدگی و خراشیدگی صدا هنگام فریاد زدن یا خنده‌های بلند.',
    },
  ];

  const activePreset = presets.find(p => p.id === selectedPreset) || presets[0];

  return (
    <div className="my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white shadow-xs">
            <Mic className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-900 dark:text-white">
              راهنمای مهندسی صدا و استاندارد -14 LUFS (Audio Mastering Lab)
            </h3>
            <span className="text-[11px] text-zinc-400">
              صدا ۸۰٪ تجربه تماشای ویدیو است؛ تنظیم استاندارد بلندی، حذف نویز و تفکیک فرکانس
            </span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
          AUDIO_ENGINEERING_LAB
        </span>
      </div>

      {/* Main Waveform Image */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 relative aspect-16/9 max-h-[300px]">
        <img
          src={ytAudioWaveformMastering}
          alt="شکل موج صدا و مسترینگ -14 LUFS"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent flex items-end justify-between p-4">
          <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 font-bold">
            <Volume2 className="h-4 w-4" /> هدف رسمی یوتیوب: Integrated Loudness: -14 LUFS (±1)
          </span>
          <span className="text-xs font-mono text-zinc-300">
            True Peak Ceiling: -1.0 dB
          </span>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {presets.map(preset => (
            <button
              key={preset.id}
              onClick={() => setSelectedPreset(preset.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedPreset === preset.id
                  ? 'bg-red-600 text-white font-bold shadow-xs'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Selected Preset Details */}
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <span className="font-bold text-zinc-900 dark:text-white">
              پیکربندی بهینه برای: {activePreset.name}
            </span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              بلندی هدف: {activePreset.lufs}
            </span>
          </div>

          <p className="text-zinc-600 dark:text-zinc-300 text-[11px] leading-relaxed">
            {activePreset.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px]">
            <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-0.5">فرمول اکولایزر (EQ):</span>
              <span className="text-zinc-600 dark:text-zinc-400">{activePreset.eqNotes}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="font-bold text-zinc-800 dark:text-zinc-200 block mb-0.5">کمپرسور و کنترل دینامیک:</span>
              <span className="text-zinc-600 dark:text-zinc-400">{activePreset.compressorRatio}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
