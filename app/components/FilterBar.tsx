import { Filter, X } from 'lucide-react';
import { SourceCategory, Importance } from '@/app/types';

interface FilterBarProps {
  sourceCategories: string[];
  allTags: string[];
  selectedSourceCategory: SourceCategory | 'all';
  selectedTags: string[];
  selectedImportance: Importance | 'all';
  onSourceCategoryChange: (category: SourceCategory | 'all') => void;
  onTagToggle: (tag: string) => void;
  onImportanceChange: (importance: Importance | 'all') => void;
  onClearFilters: () => void;
}

export default function FilterBar({
  sourceCategories,
  allTags,
  selectedSourceCategory,
  selectedTags,
  selectedImportance,
  onSourceCategoryChange,
  onTagToggle,
  onImportanceChange,
  onClearFilters,
}: FilterBarProps) {
  const importanceOptions: { value: Importance | 'all'; label: string }[] = [
    { value: 'all', label: '全部重要度' },
    { value: 'high', label: '高重要度' },
    { value: 'medium', label: '中重要度' },
    { value: 'low', label: '低重要度' },
  ];

  const hasActiveFilters = selectedSourceCategory !== 'all' || selectedTags.length > 0 || selectedImportance !== 'all';

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-8 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <h2 className="font-semibold text-gray-800">筛选条件</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            清除筛选
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 来源类别筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">来源类别</label>
          <select
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={selectedSourceCategory}
            onChange={(e) => onSourceCategoryChange(e.target.value as SourceCategory | 'all')}
          >
            <option value="all">全部类别</option>
            {sourceCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* 重要度筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">重要度</label>
          <div className="flex flex-wrap gap-2">
            {importanceOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onImportanceChange(option.value)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition ${selectedImportance === option.value
                    ? option.value === 'high'
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : option.value === 'medium'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : option.value === 'low'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-gray-100 text-gray-800 border-gray-300'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 标签筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">标签</label>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-1">
            {allTags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => onTagToggle(tag)}
                  className={`px-3 py-1.5 text-sm rounded-lg border transition ${isSelected
                      ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 已选标签提示 */}
      {selectedTags.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">已选标签：</p>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded-full"
              >
                {tag}
                <button
                  onClick={() => onTagToggle(tag)}
                  className="text-indigo-600 hover:text-indigo-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}