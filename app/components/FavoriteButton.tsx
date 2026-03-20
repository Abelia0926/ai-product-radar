'use client';

import { Star } from 'lucide-react';
import { useFavorites } from '@/app/hooks/useFavorites';

interface FavoriteButtonProps {
  id: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'icon' | 'text' | 'both';
}

export default function FavoriteButton({ id, size = 'md', variant = 'both' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(id);

  const sizeClasses = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-2.5',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(id);
  };

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition-colors flex items-center gap-1.5`}
      aria-label={favorite ? '取消收藏' : '收藏'}
      title={favorite ? '取消收藏' : '收藏'}
    >
      <Star
        className={favorite ? 'text-amber-500 fill-amber-500' : 'text-gray-400'}
        size={iconSizes[size]}
        fill={favorite ? 'currentColor' : 'none'}
      />
      {(variant === 'text' || variant === 'both') && (
        <span className="text-sm font-medium text-gray-700">
          {favorite ? '已收藏' : '收藏'}
        </span>
      )}
    </button>
  );
}