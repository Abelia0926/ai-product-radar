import updatesData from './updates.json';
import { Update } from '@/app/types';

// 确保数据符合类型
const updates: Update[] = updatesData as Update[];

// 统计函数
export function getStats(updates: Update[]) {
  const total = updates.length;
  const highImportance = updates.filter(u => u.importance === 'high').length;
  const sources = new Set(updates.map(u => u.source)).size;
  const latestDate = updates
    .map(u => u.published_at ? new Date(u.published_at).getTime() : 0)
    .reduce((max, date) => date > max ? date : max, 0);
  const latestDateStr = latestDate ? new Date(latestDate).toLocaleDateString('zh-CN') : '暂无';
  
  return { total, highImportance, sources, latestDate: latestDateStr };
}

// 获取所有唯一的来源类别
export function getSourceCategories(updates: Update[]): string[] {
  const categories = updates.map(u => u.source_category);
  return Array.from(new Set(categories));
}

// 获取所有唯一的标签
export function getAllTags(updates: Update[]): string[] {
  const tagSet = new Set<string>();
  updates.forEach(u => u.tags.forEach(tag => tagSet.add(tag)));
  return Array.from(tagSet).sort();
}

export default updates;