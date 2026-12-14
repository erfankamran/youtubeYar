import React, { useState, useEffect } from 'react';
import { CHECKLISTS_DATA } from '../../data/checklists';
import { CheckSquare, RotateCcw, AlertTriangle } from 'lucide-react';

export const ChecklistsView: React.FC = () => {
  const [selectedGroupId, setSelectedGroupId] = useState<string>(CHECKLISTS_DATA[0].id);
  const currentGroup = CHECKLISTS_DATA.find(g => g.id === selectedGroupId) || CHECKLISTS_DATA[0];

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('yt_docs_checklist_progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('yt_docs_checklist_progress', JSON.stringify(checkedItems));
    } catch (e) {
      console.error(e);
    }
  }, [checkedItems]);

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetGroup = () => {
    const updated = { ...checkedItems };
    currentGroup.items.forEach(item => {
      delete updated[item.id];
    });
    setCheckedItems(updated);
  };

  const groupItemCount = currentGroup.items.length;
  const completedCount = currentGroup.items.filter(item => checkedItems[item.id]).length;
  const progressPercentage = groupItemCount > 0 ? Math.round((completedCount / groupItemCount) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <CheckSquare className="h-4 w-4" />
          <span>چک‌لیست‌های تعاملی عملیاتی (Interactive Checklists)</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          چک‌لیست‌های بازبینی و تضمین کیفیت
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          پیش از فشردن رکورد یا انتشار عمومی ویدیو، آیتم‌های فنی و محتوایی را بررسی و تایید کنید. وضعیت شما به صورت خودکار ذخیره می‌شود.
        </p>
      </div>

      {/* Group Selector Tabs */}
      <div className="flex flex-wrap gap-2 pb-4 mb-6 border-b border-zinc-200 dark:border-zinc-800">
        {CHECKLISTS_DATA.map(group => (
          <button
            key={group.id}
            onClick={() => setSelectedGroupId(group.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              selectedGroupId === group.id
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-xs'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            {group.title}
          </button>
        ))}
      </div>

      {/* Progress & Reset Bar */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 mb-6 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div>
            <span className="font-bold text-zinc-900 dark:text-white">
              میزان پیشرفت چک‌لیست: {completedCount} از {groupItemCount} آیتم ({progressPercentage}٪)
            </span>
          </div>
          <button
            onClick={handleResetGroup}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>پاک کردن علامت‌ها</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="rounded-xl border border-zinc-200 bg-white divide-y divide-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:divide-zinc-800">
        {currentGroup.items.map(item => {
          const isChecked = !!checkedItems[item.id];
          return (
            <label
              key={item.id}
              className={`flex items-start gap-3.5 p-4 cursor-pointer transition-colors ${
                isChecked
                  ? 'bg-zinc-50/70 dark:bg-zinc-900/40 text-zinc-400'
                  : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleCheck(item.id)}
                className="mt-1 h-4 w-4 rounded-sm border-zinc-300 accent-emerald-600 focus:ring-emerald-500 dark:border-zinc-700 cursor-pointer"
              />
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs font-semibold ${isChecked ? 'line-through text-zinc-400 dark:text-zinc-500' : 'text-zinc-900 dark:text-zinc-100'}`}>
                    {item.label}
                  </span>
                  {item.isCritical && (
                    <span className="flex items-center gap-1 text-[10px] font-medium text-rose-600 dark:text-rose-400">
                      <AlertTriangle className="h-3 w-3" />
                      <span>حیاتی</span>
                    </span>
                  )}
                </div>
                {item.details && (
                  <p className={`text-[11px] leading-relaxed ${isChecked ? 'text-zinc-400 dark:text-zinc-500' : 'text-zinc-500 dark:text-zinc-400'}`}>
                    {item.details}
                  </p>
                )}
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};
