import { ExternalLink, ChevronRight, Calendar, Tag } from 'lucide-react';
import { Update } from '@/app/types';
import FavoriteButton from '@/app/components/FavoriteButton';
import { getUpdateId } from '@/app/hooks/useFavorites';

interface UpdateCardProps {
  update: Update;
  onViewDetail: (update: Update) => void;
}

export default function UpdateCard({ update, onViewDetail }: UpdateCardProps) {
  const importanceColor = {
    high: 'border-red-300 bg-red-50',
    medium: 'border-amber-300 bg-amber-50',
    low: 'border-blue-300 bg-blue-50',
  }[update.importance];

  const importanceText = {
    high: '高重要度',
    medium: '中重要度',
    low: '低重要度',
  }[update.importance];

  const updateId = getUpdateId(update.original_url);

  return (
    <div className={`border rounded-xl p-5 mb-5 shadow-sm hover:shadow-md transition-shadow duration-200 ${importanceColor}`}>
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex-1">
          {/* 标题区域 */}
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{update.title_zh}</h3>
              <p className="text-gray-500 text-sm mt-1">{update.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <FavoriteButton id={updateId} size="sm" variant="icon" />
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${update.importance === 'high' ? 'bg-red-100 text-red-800' : update.importance === 'medium' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                {importanceText}
              </span>
            </div>
          </div>

          {/* 元信息 */}
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <span className="font-medium">{update.source}</span>
              <span className="text-gray-400">•</span>
              <span>{update.source_category}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {update.published_at ? new Date(update.published_at).toLocaleDateString('zh-CN') : '未注明'}
            </div>
            <div className="flex items-center gap-1">
              <Tag className="w-4 h-4" />
              <span>{update.content_type}</span>
            </div>
          </div>

          {/* 摘要 */}
          <p className="mt-4 text-gray-700 line-clamp-2">{update.summary}</p>

          {/* 标签 */}
          <div className="flex flex-wrap gap-2 mt-4">
            {update.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {update.tags.length > 5 && (
              <span className="px-2.5 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                +{update.tags.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-4">
          <button
            onClick={() => onViewDetail(update)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            查看详情
            <ChevronRight className="w-4 h-4" />
          </button>
          <a
            href={update.original_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            查看原文
            <ExternalLink className="w-4 h-4" />
          </a>
          <FavoriteButton id={updateId} size="md" variant="both" />
        </div>
      </div>
    </div>
  );
}