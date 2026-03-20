'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ai-radar-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  // 从 localStorage 初始化
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error);
    }
  }, []);

  // 保存到 localStorage
  const saveFavorites = useCallback((newFavorites: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error);
    }
  }, []);

  // 添加收藏
  const addFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      if (prev.includes(id)) return prev;
      const newFavorites = [...prev, id];
      saveFavorites(newFavorites);
      return newFavorites;
    });
  }, [saveFavorites]);

  // 移除收藏
  const removeFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const newFavorites = prev.filter(favId => favId !== id);
      saveFavorites(newFavorites);
      return newFavorites;
    });
  }, [saveFavorites]);

  // 切换收藏状态
  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(id)
        ? prev.filter(favId => favId !== id)
        : [...prev, id];
      saveFavorites(newFavorites);
      return newFavorites;
    });
  }, [saveFavorites]);

  // 检查是否已收藏
  const isFavorite = useCallback((id: string) => {
    return favorites.includes(id);
  }, [favorites]);

  // 获取收藏数量
  const favoritesCount = favorites.length;

  return {
    favorites,
    favoritesCount,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  };
}

// 生成动态的唯一标识符
export function getUpdateId(originalUrl: string): string {
  return originalUrl;
}