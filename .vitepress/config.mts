import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '技术部',
  description: '上海交通大学张江理工国际学院学生会技术部的活动与教学资料',
  appearance: false,
  cleanUrls: true,
  sitemap: { hostname: 'https://techji.gcers.org' },
  themeConfig: {
    outline: { label: '本页目录' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    nav: [
      { text: '首页', link: '/' },
      { text: 'Workshop', link: '/technology/workshops', activeMatch: '^/(technology/workshops|workshops/)' },
      { text: '历届项目', link: '/technology/projects' },
      { text: '加入我们', link: '/technology/', activeMatch: '^/technology/$' }
    ]
  },
  srcDir: '学院活动集合网站',
  srcExclude: [
    'README.md',
    'public/**',
    '{affairs,arts,innovation,liaison,media,sports,student-union,volunteers}/**'
  ]
})
