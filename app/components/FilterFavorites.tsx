'use client';

import { Bookmark } from 'lucide-react';
import { useFavorites } from '@/app/hooks/useFavorites';

interface FilterFavoritesProps {
  showOnlyFavorites: boolean;
  onToggle: (showOnlyFavorites: boolean) => void;
}

export default function FilterFavorites({ showOnlyFavorites, onToggle }: FilterFavoritesProps) {
  const { favoritesCount } = useFavorites();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${showOnlyFavorites ? 'bg-amber-50 text-amber-700' : 'bg-gray-50 text-gray-700'}`}>
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">我的收藏</h3>
            <p className="text-sm text-gray-600">已收藏 {favoritesCount} 条动态</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => onToggle(!showOnlyFavorites)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showOnlyFavorites ? 'bg-amber-500' : 'bg-gray-300'}`}
            aria-label={showOnlyFavorites ? '显示全部动态' : '只看收藏动态'}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showOnlyFavorites ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </button>
          <span className="text-sm font-medium text-gray-700">
            {showOnlyFavorites ? '只看收藏' : '显示全部'}
          </span>
        </div>
      </div>
      
      {showOnlyFavorites && favoritesCount === 0 && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm">
          暂无收藏的动态。点击卡片上的 <span className="font-medium">收藏</span> 按钮添加收藏。
        </div>
      )}
    </div>
  );
}