# 开始使用

欢迎来到 LLM Knowledge。这里是你的大语言模型学习笔记空间。

## 添加第一篇笔记

1. 在 `docs/notes/` 下新建 Markdown 文件，例如 `transformer.md`。
2. 写下笔记标题、正文和参考资料。
3. 在 `docs/.vitepress/config.mts` 的侧边栏中添加对应链接。
4. 更新[笔记目录](/notes/)，让读者能够找到新内容。

## 本地预览

在项目目录运行：

```bash
npm ci
npm run docs:dev
```

浏览器打开终端显示的地址。修改 Markdown 并保存后，页面会自动更新。

## 发布更新

先运行 `npm run docs:build` 检查构建和站内链接，再将更改提交并推送到 `main` 分支。GitHub Actions 将自动构建和发布站点。

更多格式可参考[写作示例](/guide/writing)。
