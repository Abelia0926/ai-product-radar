# AI Product Radar｜全球 AI 产品动态追踪

这是一个基于 Next.js + React + TypeScript + Tailwind CSS 构建的 AI 产品动态追踪 Dashboard，面向中文用户，提供简洁、克制、专业的产品动态监控体验。

## ✨ 功能特性

- **实时数据概览**：动态总数、高重要度数量、覆盖来源统计、最新更新时间
- **智能筛选**：按来源类别、重要度、标签多维度筛选
- **深度搜索**：支持标题、摘要、来源的全文搜索
- **详情分析**：弹窗展示完整信息，包含商业/产品视角分析
- **专业设计**：简洁克制的科技媒体风格，响应式布局

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 📊 数据管理

### 数据文件位置
```
app/data/updates.json
```

### 数据结构
数据为 JSON 数组，每个对象包含以下字段：
- `title`: 原始英文标题
- `title_zh`: 中文标题（主要显示）
- `source`: 来源名称（如 OpenAI Blog）
- `source_category`: 来源类别（官方博客/产品发现等）
- `region`: 地区
- `published_at`: 发布日期
- `content_type`: 内容类型（模型更新/功能上线等）
- `summary`: 中文摘要
- `key_points`: 中文要点数组
- `tags`: 标签数组
- `importance`: 重要度（high/medium/low）
- `why_it_matters`: 商业/产品视角点评
- `original_url`: 原始链接

### 数据更新流程

#### 1. 开发环境
- 修改 `app/data/updates.json` 文件
- 开发服务器**通常会自动热重载**，页面会立即更新
- 如果页面没有自动更新，可以：
  - 手动刷新浏览器页面
  - 或重启开发服务器（Ctrl+C 停止，然后重新 `npm run dev`）

#### 2. 生产环境
- 修改 `app/data/updates.json` 文件
- 需要重新构建项目：
  ```bash
  npm run build
  npm start
  ```

> ⚠️ **重要提示**：`npm install` 用于安装/更新依赖包，**不需要**在修改数据文件后运行。只有在修改了 `package.json` 中的依赖时才需要运行 `npm install`。

## 🏗️ 项目结构

```
app/
├── components/              # React 组件
│   ├── DashboardStats.tsx   # 数据概览卡片
│   ├── FilterBar.tsx        # 筛选工具栏
│   ├── Header.tsx           # 顶部导航与搜索
│   ├── UpdateCard.tsx       # 动态卡片
│   └── UpdateDetailModal.tsx # 详情弹窗
├── data/
│   ├── updates.json         # 动态数据（可编辑）
│   └── updates.ts           # 数据导入与工具函数
├── types/
│   └── index.ts             # TypeScript 类型定义
├── page.tsx                 # 主页面
├── layout.tsx               # 根布局
└── globals.css              # 全局样式
```

## 🎨 技术栈

- **框架**: Next.js 16 (App Router)
- **UI**: React 19 + TypeScript
- **样式**: Tailwind CSS 4
- **图标**: Lucide React
- **部署**: 支持 Vercel 等平台

## 🔧 开发指南

### 添加新数据
1. 在 `app/data/updates.json` 中添加新的动态对象
2. 确保字段格式与现有数据一致
3. 保存文件，页面将自动更新

### 修改筛选逻辑
- 筛选逻辑位于 `app/page.tsx` 的 `filteredUpdates` 计算中
- 标签管理在 `app/data/updates.ts` 的 `getAllTags` 函数

### 自定义样式
- 主样式文件：`app/globals.css`
- 组件样式使用 Tailwind CSS 类名

## 📱 响应式设计

- **桌面端**：完整 Dashboard 布局，侧边筛选
- **平板端**：自适应网格，优化触摸交互
- **移动端**：垂直堆叠，触控友好的按钮

## 📄 许可证

本项目仅供学习和演示使用。数据来源于公开的 AI 产品公告，请以官方信息为准。