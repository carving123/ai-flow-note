# Setup / 安装与运行

AIFlowNote is a Next.js course-style learning site. This guide covers local setup, build checks, GitHub upload, and later GitHub updates.
AIFlowNote 是一个 Next.js 课程式学习网站。本指南包含本地安装、构建检查、上传 GitHub，以及后续更新 GitHub 的方法。

## Local Development / 本地开发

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

Open the site:
打开网站：

```text
http://localhost:3000/
```

If PowerShell blocks `npm`, use:
如果 PowerShell 阻止 `npm`，可使用：

```bash
npm.cmd run dev
```

## Build Check / 构建检查

Run this before uploading or deploying:
上传或部署前先运行：

```bash
npm.cmd run build
```

The build should generate the homepage, note pages, `robots.txt`, and `sitemap.xml`.
构建成功后应生成首页、笔记页、`robots.txt` 和 `sitemap.xml`。

## First Upload To GitHub / 首次上传到 GitHub

Only run these commands after creating an empty GitHub repository.
请先在 GitHub 上创建一个空仓库，再执行下面命令。

Initialize Git if the project is not already a Git repository:
如果项目还不是 Git 仓库，先初始化：

```bash
git init
```

Check the current files:
查看当前文件：

```bash
git status
```

Stage files:
暂存文件：

```bash
git add .
```

Create the first commit:
创建第一次提交：

```bash
git commit -m "Initial AIFlowNote site"
```

Set the default branch name:
设置默认分支名：

```bash
git branch -M main
```

Connect the local project to GitHub:
关联到 GitHub 仓库：

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Upload the project:
推送项目：

```bash
git push -u origin main
```

## Update GitHub After Changes / 修改后更新到 GitHub

After editing content or code, check what changed:
修改内容或代码后，先查看变更：

```bash
git status
```

Review the changed files:
查看具体差异：

```bash
git diff
```

Run the build check:
运行构建检查：

```bash
npm.cmd run build
```

Stage the update:
暂存更新：

```bash
git add .
```

Commit with a clear message:
用清晰的提交信息提交：

```bash
git commit -m "Update site content"
```

Push to GitHub:
推送到 GitHub：

```bash
git push
```

## Deploy To Vercel / 部署到 Vercel

Import the GitHub repository in Vercel. Vercel detects Next.js automatically.
在 Vercel 中导入 GitHub 仓库，Vercel 会自动识别 Next.js 项目。

After deployment, check:
部署后请检查：

- Homepage: `/`
- Notes: `/notes/ai-basics`, `/notes/ai-cases`, and other navigation pages
- SEO files: `/robots.txt`, `/sitemap.xml`
- 首页：`/`
- 笔记页：`/notes/ai-basics`、`/notes/ai-cases` 以及其他导航页
- SEO 文件：`/robots.txt`、`/sitemap.xml`
