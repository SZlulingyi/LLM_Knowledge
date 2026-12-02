import { defineConfig } from 'vitepress'

const repository = process.env.GITHUB_REPOSITORY
const repositoryUrl = repository ? 'https://github.com/' + repository : undefined

export default defineConfig({
  lang: 'zh-CN',
  title: 'LLM Knowledge',
  description: '记录大语言模型的基础知识、学习笔记与实践经验。',
  base: process.env.VITEPRESS_BASE || '/LLM_Knowledge/',
  cleanUrls: true,
  lastUpdated: true,
  markdown: { math: true },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '学习笔记', link: '/notes/' },
      { text: '使用指南', link: '/guide/getting-started' }
    ],
    sidebar: [
      { text: '使用指南', items: [
        { text: '开始使用', link: '/guide/getting-started' },
        { text: '写作示例', link: '/guide/writing' }
      ] },
      { text: '学习笔记', items: [
        { text: '笔记目录', link: '/notes/' },
        { text: 'LLM 学习路线', link: '/notes/llm-basics' }
      ] }
    ],
    search: { provider: 'local', options: { locales: { root: { translations: {
      button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
      modal: { noResultsText: '没有找到相关内容', resetButtonTitle: '清除搜索',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
    } } } } },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '切换主题',
    ...(repositoryUrl ? {
      socialLinks: [{ icon: 'github', link: repositoryUrl }],
      editLink: { pattern: repositoryUrl + '/edit/main/docs/:path', text: '在 GitHub 上编辑此页' }
    } : {})
  }
})
