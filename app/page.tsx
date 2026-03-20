'use client';

import { useState, useMemo } from 'react';
import Header from '@/app/components/Header';
import DashboardStats from '@/app/components/DashboardStats';
import FilterBar from '@/app/components/FilterBar';
import FilterFavorites from '@/app/components/FilterFavorites';
import UpdateCard from '@/app/components/UpdateCard';
import UpdateDetailModal from '@/app/components/UpdateDetailModal';
import updates, { getStats, getSourceCategories, getAllTags } from '@/app/data/updates';
import { Update, SourceCategory, Importance } from '@/app/types';
import { useFavorites, getUpdateId } from '@/app/hooks/useFavorites';

export default function Home() {
  // 状态管理
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSourceCategory, setSelectedSourceCategory] = useState<SourceCategory | 'all'>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedImportance, setSelectedImportance] = useState<Importance | 'all'>('all');
  const [selectedUpdate, setSelectedUpdate] = useState<Update | null>(null);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // 收藏功能
  const { isFavorite } = useFavorites();

  // 获取所有可用的来源类别和标签
  const sourceCategories = getSourceCategories(updates);
  const allTags = getAllTags(updates);

  // 筛选逻辑
  const filteredUpdates = useMemo(() => {
    return updates.filter((update) => {
      // 搜索筛选
      const matchesSearch =
        searchQuery === '' ||
        update.title_zh.toLowerCase().includes(searchQuery.toLowerCase()) ||
        update.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        update.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        update.source.toLowerCase().includes(searchQuery.toLowerCase());

      // 来源类别筛选
      const matchesSourceCategory =
        selectedSourceCategory === 'all' || update.source_category === selectedSourceCategory;

      // 重要度筛选
      const matchesImportance =
        selectedImportance === 'all' || update.importance === selectedImportance;

      // 标签筛选（如果选择了标签，则至少匹配一个）
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => update.tags.includes(tag));

      // 收藏筛选
      const matchesFavorites =
        !showOnlyFavorites || isFavorite(getUpdateId(update.original_url));

      return matchesSearch && matchesSourceCategory && matchesImportance && matchesTags && matchesFavorites;
    });
  }, [searchQuery, selectedSourceCategory, selectedImportance, selectedTags, showOnlyFavorites, isFavorite]);

  // 排序：按时间倒序（published_at 为 null 的排最后）
  const sortedUpdates = useMemo(() => {
    return [...filteredUpdates].sort((a, b) => {
      const dateA = a.published_at ? new Date(a.published_at).getTime() : 0;
      const dateB = b.published_at ? new Date(b.published_at).getTime() : 0;
      return dateB - dateA;
    });
  }, [filteredUpdates]);

  // 统计数据
  const stats = getStats(filteredUpdates);

  // 事件处理
  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleClearFilters = () => {
    setSelectedSourceCategory('all');
    setSelectedTags([]);
    setSelectedImportance('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <DashboardStats
          total={stats.total}
          highImportance={stats.highImportance}
          sources={stats.sources}
          latestDate={stats.latestDate}
        />

        <FilterFavorites
          showOnlyFavorites={showOnlyFavorites}
          onToggle={setShowOnlyFavorites}
        />

        <FilterBar
          sourceCategories={sourceCategories}
          allTags={allTags}
          selectedSourceCategory={selectedSourceCategory}
          selectedTags={selectedTags}
          selectedImportance={selectedImportance}
          onSourceCategoryChange={setSelectedSourceCategory}
          onTagToggle={handleTagToggle}
          onImportanceChange={setSelectedImportance}
          onClearFilters={handleClearFilters}
        />

        {/* 动态列表 */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              动态追踪 {sortedUpdates.length > 0 && `(${sortedUpdates.length})`}
            </h2>
            <p className="text-gray-500 text-sm">
              按发布时间倒序排列
            </p>
          </div>

          {sortedUpdates.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <p className="text-gray-500 text-lg">没有找到匹配的动态</p>
              <button
                onClick={handleClearFilters}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                清除所有筛选条件
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedUpdates.map((update) => (
                <UpdateCard
                  key={`${update.source}-${update.title}`}
                  update={update}
                  onViewDetail={setSelectedUpdate}
                />
              ))}
            </div>
          )}
        </div>

        {/* 详情弹窗 */}
        <UpdateDetailModal
          update={selectedUpdate}
          onClose={() => setSelectedUpdate(null)}
        />
      </div>

      {/* 页脚 */}
      <footer className="border-t border-gray-200 py-6 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-4">
          <p>AI Product Radar © 2026 • 全球 AI 产品动态追踪工具 • 数据仅供参考，请以官方信息为准</p>
        </div>
      </footer>
    </div>
  );
}