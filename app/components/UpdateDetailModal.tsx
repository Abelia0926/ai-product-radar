import { X, ExternalLink, Calendar, Tag, AlertCircle, ChevronRight } from 'lucide-react';
import { Update } from '@/app/types';
import TermHighlighter from '@/app/components/TermHighlighter';
import FavoriteButton from '@/app/components/FavoriteButton';
import { getUpdateId } from '@/app/hooks/useFavorites';

interface UpdateDetailModalProps {
  update: Update | null;
  onClose: () => void;
}

export default function UpdateDetailModal({ update, onClose }: UpdateDetailModalProps) {
  if (!update) return null;

  const importanceColor = {
    high: 'bg-red-50 border-red-200 text-red-800',
    medium: 'bg-amber-50 border-amber-200 text-amber-800',
    low: 'bg-blue-50 border-blue-200 text-blue-800',
  }[update.importance];

  const importanceText = {
    high: '高重要度',
    medium: '中重要度',
    low: '低重要度',
  }[update.importance];

  const updateId = getUpdateId(update.original_url);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* 模态框头部 */}
        <div className="border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-gray-900">{update.title_zh}</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${importanceColor}`}>
                {importanceText}
              </span>
              <FavoriteButton id={updateId} size="md" variant="icon" />
            </div>
            <p className="text-gray-500">{update.title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors ml-4"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* 模态框内容 */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左侧：主要信息 */}
            <div className="lg:col-span-2 space-y-6">
              {/* 摘要 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">摘要</h3>
                <div className="text-gray-700 leading-relaxed">
                  <TermHighlighter text={update.summary} />
                </div>
              </div>

              {/* 关键要点 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">关键要点</h3>
                <ul className="space-y-2">
                  {update.key_points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <ChevronRight className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        <TermHighlighter text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 为什么重要 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">商业/产品视角分析</h3>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-blue-900 mb-2">为什么重要</h4>
                      <p className="text-blue-800 leading-relaxed">{update.why_it_matters}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 右侧：元信息 */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">元信息</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">来源</p>
                    <p className="font-medium">{update.source}</p>
                    <p className="text-sm text-gray-600">{update.source_category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">地区</p>
                    <p className="font-medium">{update.region}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">发布日期</p>
                    <p className="font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {update.published_at ? new Date(update.published_at).toLocaleDateString('zh-CN') : '未注明'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">内容类型</p>
                    <p className="font-medium flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      {update.content_type}
                    </p>
                  </div>
                </div>
              </div>

              {/* 标签 */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">标签</h3>
                <div className="flex flex-wrap gap-2">
                  <TermHighlighter text={update.tags} />
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="space-y-3">
                <FavoriteButton id={updateId} size="lg" variant="both" />
                <a
                  href={update.original_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 px-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-center font-medium flex items-center justify-center gap-2"
                >
                  查看原文
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 模态框底部 */}
        <div className="border-t border-gray-200 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}