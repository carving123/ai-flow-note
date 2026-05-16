# AIFlowNote

AIFlowNote is a beginner-friendly AI learning notebook built with Next.js.
AIFlowNote 是一个面向初学者的 AI 学习笔记站，使用 Next.js 构建。

It uses a course-style layout, local note data, and static generation for note pages.
它采用课程式布局、本地笔记数据，以及静态生成的笔记页面。

## Features / 功能

- Course-style homepage
- 课程式首页
- Chapter navigation from `01` to `13`
- 从 `01` 到 `13` 的章节导航
- Dynamic note pages powered by local content
- 基于本地内容的动态笔记页
- Site-wide SEO metadata
- 全站 SEO metadata
- `robots.txt` and `sitemap.xml`
- `robots.txt` 和 `sitemap.xml`

## Tech Stack / 技术栈

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives

## Getting Started / 快速开始

Install dependencies:
安装依赖：

```bash
npm install
```

Start the development server:
启动开发服务器：

```bash
npm run dev
```

If PowerShell blocks `npm`, use:
如果 PowerShell 阻止 `npm`，可使用：

```bash
npm.cmd run dev
```

Open the site:
打开网站：

```text
http://localhost:3000/
```

Build for production:
生产构建：

```bash
npm.cmd run build
```

## Project Structure / 项目结构

- `app/page.tsx` - homepage lesson
- `app/page.tsx` - 首页课程页
- `app/notes/[slug]/page.tsx` - dynamic note page template
- `app/notes/[slug]/page.tsx` - 动态笔记页模板
- `components/site-header.tsx` - chapter navigation
- `components/site-header.tsx` - 章节导航
- `components/site-footer.tsx` - footer links
- `components/site-footer.tsx` - 底部链接
- `lib/content.ts` - all note content
- `lib/content.ts` - 所有笔记内容
- `docs/setup.md` - setup and GitHub instructions
- `docs/setup.md` - 安装与 GitHub 指令

## Content Editing / 内容修改

Edit note content in:
修改笔记内容请编辑：

```text
lib/content.ts
```

Edit navigation labels and links in:
修改导航文字和链接请编辑：

```text
components/site-header.tsx
```

Edit the homepage lesson in:
修改首页课程页请编辑：

```text
app/page.tsx
```

Edit site-wide SEO in:
修改全站 SEO 请编辑：

```text
app/layout.tsx
app/robots.ts
app/sitemap.ts
```

## GitHub Upload / 上传到 GitHub

First upload:
首次上传：

```bash
git init
git add .
git commit -m "Initial AIFlowNote site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Later updates:
后续更新：

```bash
git status
git add .
git commit -m "Update site content"
git push
```

## Deploy / 部署

The repository can be deployed on Vercel by importing the GitHub repo.
把仓库导入 Vercel 即可部署，Vercel 会自动识别 Next.js 项目。
