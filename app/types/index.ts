export type Importance = 'high' | 'medium' | 'low';
export type SourceCategory = '官方博客' | '产品发现' | '技术社区' | '公开账号' | '官方新闻页' | '新品平台' | '开源社区' | '官方更新日志' | '入口页' | '重要合作' | '平台扩张' | '新机构发布' | '生态建设' | '新模型发布' | '新功能上线' | '新产品发布' | 'API/开发者工具' | '功能更新合集' | '安全能力更新' | '创始人动态' | '榜单/分类页' | '榜单/趋势页';

export interface Update {
  title: string;
  title_zh: string;
  source: string;
  source_category: SourceCategory;
  region: string;
  published_at: string | null;
  content_type: string;
  summary: string;
  key_points: string[];
  tags: string[];
  importance: Importance;
  why_it_matters: string;
  original_url: string;
}

export type FilterState = {
  sourceCategory: SourceCategory | 'all';
  tags: string[];
  importance: Importance | 'all';
  searchQuery: string;
};

export type SortOrder = 'newest' | 'oldest';