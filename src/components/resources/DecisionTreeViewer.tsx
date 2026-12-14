import React, { useState } from 'react';
import { DECISION_TREES } from '../../data/decisionTrees';
import { GitBranch, RotateCcw, ArrowLeft, CheckCircle2, BookOpen } from 'lucide-react';

interface DecisionTreeViewerProps {
  onNavigate: (slug: string) => void;
}

export const DecisionTreeViewer: React.FC<DecisionTreeViewerProps> = ({ onNavigate }) => {
  const [selectedTreeId, setSelectedTreeId] = useState<string>(DECISION_TREES[0].id);
  const currentTree = DECISION_TREES.find(t => t.id === selectedTreeId) || DECISION_TREES[0];

  const [currentNodeId, setCurrentNodeId] = useState<string>(currentTree.rootNodeId);
  const [history, setHistory] = useState<string[]>([currentTree.rootNodeId]);

  const handleSelectTree = (treeId: string) => {
    setSelectedTreeId(treeId);
    const tree = DECISION_TREES.find(t => t.id === treeId) || DECISION_TREES[0];
    setCurrentNodeId(tree.rootNodeId);
    setHistory([tree.rootNodeId]);
  };

  const handleReset = () => {
    setCurrentNodeId(currentTree.rootNodeId);
    setHistory([currentTree.rootNodeId]);
  };

  const currentNode = currentTree.nodes[currentNodeId];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-600 dark:text-red-400">
          <GitBranch className="h-4 w-4" />
          <span>درخت تصمیم‌گیری تعاملی (Interactive Decision Tree)</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
          عیب‌یابی منطقی شاخه‌به‌شاخه
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400">
          با پاسخ دادن به سوالات پله‌ای، مسیر علت و معلول افت ویدیوی خود را ردیابی کنید.
        </p>
      </div>

      {/* Tree Selector Tabs */}
      <div className="flex flex-wrap gap-2 pb-4 mb-6 border-b border-zinc-200 dark:border-zinc-800">
        {DECISION_TREES.map(tree => (
          <button
            key={tree.id}
            onClick={() => handleSelectTree(tree.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedTreeId === tree.id
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            {tree.title}
          </button>
        ))}
      </div>

      {/* Main Interaction Area */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <span className="text-xs text-zinc-400">
            مرحله {history.length} از مسیر تصمیم‌گیری
          </span>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>شروع مجدد</span>
          </button>
        </div>

        {currentNode ? (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white leading-relaxed">
              {currentNode.question}
            </h3>
            {currentNode.description && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {currentNode.description}
              </p>
            )}

            <div className="pt-2 space-y-2.5">
              {currentNode.options.map((opt, idx) => (
                <div key={idx}>
                  {opt.isResult && opt.result ? (
                    /* Final Result Leaf */
                    <div className="rounded-xl border border-red-200 bg-red-50/40 p-5 dark:border-red-900/40 dark:bg-red-950/20 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-600 dark:text-red-400">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>پایان درخت تصمیم // {opt.result.problemCode}</span>
                      </div>
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                        {opt.result.title}
                      </h4>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {opt.result.diagnosis}
                      </p>

                      <div className="pt-2 space-y-1.5">
                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 block">
                          اقدامات عملیاتی مستقیم:
                        </span>
                        <ul className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1 pr-4 list-disc">
                          {opt.result.actions.map((act, i) => (
                            <li key={i}>{act}</li>
                          ))}
                        </ul>
                      </div>

                      {opt.result.recommendedDocSlug && (
                        <div className="pt-3">
                          <button
                            onClick={() => onNavigate(opt.result!.recommendedDocSlug!)}
                            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700 transition-colors"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>مطالعه مستند: {opt.result.recommendedDocTitle}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Branch Option */
                    <button
                      onClick={() => {
                        if (opt.nextNodeId) {
                          setCurrentNodeId(opt.nextNodeId);
                          setHistory(prev => [...prev, opt.nextNodeId!]);
                        }
                      }}
                      className="w-full text-right p-3.5 rounded-lg border border-zinc-200 hover:border-red-300 bg-zinc-50/50 hover:bg-red-50/30 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:bg-zinc-800/80 transition-colors group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                          {opt.label}
                        </span>
                        <ArrowLeft className="h-4 w-4 text-zinc-400 group-hover:text-red-500 transition-transform group-hover:-translate-x-1" />
                      </div>
                      {opt.sublabel && (
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block mt-1">
                          {opt.sublabel}
                        </span>
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="text-xs text-zinc-500">مرحله‌ای یافت نشد.</p>
            <button onClick={handleReset} className="mt-2 text-xs text-red-600 underline">
              بازگشت به ابتدای درخت
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
