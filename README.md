# LLM Knowledge

使用 VitePress 构建的中文知识库，通过 GitHub Actions 自动发布到 GitHub Pages。

## 本地开发

建议使用 Node.js 24 LTS（含 npm）。

```bash
npm ci
npm run docs:dev
npm run docs:build
npm run docs:preview
```

本机还可在 PowerShell 中运行 `.\Start-Docs.ps1`。脚本优先使用项目 `.tools/node/` 下的便携 Node.js，否则使用系统 npm。便携工具不会提交到 GitHub。构建和预览可分别使用 `.\Start-Docs.ps1 -Mode build` 与 `.\Start-Docs.ps1 -Mode preview`。

开发地址以终端输出为准，默认是 http://localhost:5173/LLM_Knowledge/。

## 内容与配置

- `docs/index.md`：首页。
- `docs/notes/`：学习笔记。
- `docs/guide/`：使用指南与 Markdown/公式示例。
- `docs/.vitepress/config.mts`：站点名称、导航、侧边栏和本地搜索。
- `.github/workflows/deploy.yml`：自动构建与发布。

添加文章后，在站点配置的 `sidebar` 和笔记目录中加入链接。站内链接不用重复添加 `/LLM_Knowledge/` 前缀。

## 首次部署

1. 在 GitHub 创建公开仓库 `LLM_Knowledge`，推送本项目到 `main`。
2. 打开仓库 **Settings → Pages → Build and deployment**，将 Source 设为 **GitHub Actions**。
3. 在 **Actions → Deploy VitePress to GitHub Pages → Run workflow** 触发首次部署，或再推送一个提交。
4. 发布成功后，使用 Settings → Pages 显示的站点链接。

之后每次推送到 `main` 都会自动更新站点。工作流从 Pages 配置读取部署子路径；本地默认路径为 `/LLM_Knowledge/`。更名或使用自定义域名时，相应更新本地默认 `base`。

## 提交更新

```bash
npm run docs:build
git add docs
git commit -m "docs: add learning notes"
git push
```

构建输出在 `docs/.vitepress/dist/`，由 Actions 上传，不需提交到 Git。依赖通过 `package-lock.json` 锁定。
