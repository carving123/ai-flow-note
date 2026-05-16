# Folder Guide / 文件夹说明

This guide explains the project folders and the files most likely to be edited.
本指南说明项目中的文件夹，以及最常被修改的文件。

## Folders / 文件夹

### `app`

Next.js App Router pages and metadata routes.
Next.js App Router 页面和 metadata 路由。

Important files:
重要文件：

- `app/layout.tsx`: shared root layout and site-wide metadata
- `app/layout.tsx`：共享根布局和全站 metadata
- `app/page.tsx`: homepage course-style lesson
- `app/page.tsx`：首页课程式页面
- `app/notes/[slug]/page.tsx`: dynamic note page template
- `app/notes/[slug]/page.tsx`：动态笔记页模板
- `app/robots.ts`: generates `/robots.txt`
- `app/robots.ts`：生成 `/robots.txt`
- `app/sitemap.ts`: generates `/sitemap.xml`
- `app/sitemap.ts`：生成 `/sitemap.xml`
- `app/not-found.tsx`: fallback page for missing routes
- `app/not-found.tsx`：找不到页面时的兜底页

### `components`

Reusable interface components.
可复用的界面组件。

Important files:
重要文件：

- `components/site-header.tsx`: top chapter navigation
- `components/site-header.tsx`：顶部章节导航
- `components/site-footer.tsx`: footer links and site note
- `components/site-footer.tsx`：底部链接和站点说明
- `components/ui/button.tsx`: button primitive
- `components/ui/button.tsx`：按钮基础组件
- `components/ui/badge.tsx`: badge primitive
- `components/ui/badge.tsx`：标签基础组件

### `lib`

Shared helpers and local data.
共享工具和本地数据。

Important files:
重要文件：

- `lib/content.ts`: all note data and generated note page content
- `lib/content.ts`：所有笔记数据和页面内容
- `lib/utils.ts`: shared helpers for class names and date formatting
- `lib/utils.ts`：className 合并和日期格式化工具

### `styles`

Global styles.
全局样式。

Important files:
重要文件：

- `styles/globals.css`: Tailwind base styles, theme variables, and page background
- `styles/globals.css`：Tailwind 基础样式、主题变量和页面背景

### `docs`

Project documentation.
项目说明文档。

Important files:
重要文件：

- `docs/setup.md`: install, build, GitHub upload, and GitHub update commands
- `docs/setup.md`：安装、构建、GitHub 上传与更新命令
- `docs/project-overview.md`: site purpose, editing flow, and SEO notes
- `docs/project-overview.md`：站点用途、修改流程和 SEO 说明
- `docs/folder-guide.md`: folder and file map
- `docs/folder-guide.md`：文件夹与文件地图

## Common Tasks / 常见任务

### Edit a Navigation Label / 修改导航文字

Open:
打开：

```text
components/site-header.tsx
```

Change the `label` value in `navItems`.
修改 `navItems` 中的 `label` 值。

### Edit a Navigation Link / 修改导航链接

Open:
打开：

```text
components/site-header.tsx
```

Change the `href` value in `navItems`.
修改 `navItems` 中的 `href` 值。

### Edit a Note Page / 修改笔记内容

Open:
打开：

```text
lib/content.ts
```

Find the matching `slug`, then edit the text fields.
找到对应的 `slug`，然后修改文本字段。

### Add a Note Page / 新增笔记页面

Add a new post object in:
在以下文件中新增一条文章数据：

```text
lib/content.ts
```

Then add a navigation item in:
然后在以下文件中补充导航项：

```text
components/site-header.tsx
```

### Edit SEO / 修改 SEO

For site-wide SEO:
站点级 SEO：

```text
app/layout.tsx
```

For note page SEO:
笔记页 SEO：

```text
app/notes/[slug]/page.tsx
```

For sitemap and robots:
站点地图和 robots：

```text
app/sitemap.ts
app/robots.ts
```
