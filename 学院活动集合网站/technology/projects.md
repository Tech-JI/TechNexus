---
layout: page
title: 历届项目
---
<script setup>
const works = [
  {
    id: 'atlas', kind: '课程评价平台', title: 'Atlas',
    description: '选课前，想知道一门课的作业量和课堂体验？在 Atlas 搜索课程，读读同学们的评价，也可以在结课后分享自己的心得。',
    stack: 'Vue · Django · PostgreSQL', repo: 'CourseReview',
    action: '打开 Atlas', url: 'https://atlas.gcers.org/'
  },
  {
    id: 'guide', kind: '校园指南', title: 'GC 生存手册',
    description: '第一次登录教学平台，去哪儿找自习室，怎么加入学生组织？学长学姐把这些入学时常遇到的问题整理成一份中英文手册，随时可以在线翻阅。',
    stack: 'VitePress · Markdown', repo: 'GCSurvivalHandbook',
    action: '在线阅读', url: 'https://survive.gcers.org/'
  },
  {
    id: 'dance', kind: '舞会小程序', title: 'GC Dance Party',
    description: '从发出第一封舞伴邀请，到确认报名和查看订单，舞会的准备工作都可以在微信里完成。每届舞会有自己的主题，也沿用前一届留下的部署指南。',
    stack: '微信小程序 · 云函数', repo: '2026GCDanceParty/tree/master'
  },
  {
    id: 'joj', kind: '编程工具', title: 'JOJ Tools',
    description: '做编程作业时，读题、写代码和看评测结果常常要来回切换窗口。装上这个扩展，就能在 VS Code 侧栏打开课程和题目，提交代码并查看每次评测的结果。',
    stack: 'VS Code · TypeScript', repo: 'vscode-joj-tools',
    action: '查看扩展', url: 'https://marketplace.visualstudio.com/items?itemName=linsyking.joj-tools'
  }
]
</script>

<div class="archive">
  <header>
    <h1>历届项目</h1>
    <p>从选课到舞会，看看同学们为校园生活做过的工具。</p>
  </header>
  <article v-for="work in works" :key="work.id">
    <img :src="'/projects/' + work.id + '.webp'" alt="" width="960" height="640" :loading="work.id === 'atlas' ? 'eager' : 'lazy'">
    <div>
      <span>{{ work.kind }}</span>
      <h2>{{ work.title }}</h2>
      <p>{{ work.description }}</p>
      <small>{{ work.stack }}</small>
      <footer>
        <a v-if="work.url" :href="work.url">{{ work.action }} ↗</a>
        <button v-if="work.id === 'dance'" @click="$refs.wechat.showModal()" aria-haspopup="dialog">微信参与方式</button>
        <a :href="'https://github.com/Tech-JI/' + work.repo" :aria-label="work.title + ' GitHub 仓库'">GitHub 仓库 ↗</a>
      </footer>
    </div>
  </article>
  <dialog ref="wechat" aria-labelledby="dance-title">
    <h2 id="dance-title">GC Dance Party</h2>
    <p>在微信中搜索公众号「GC 蓝虎」，查找「舞会」相关推送。报名时间和小程序入口以当届活动通知为准。</p>
    <form method="dialog"><button>关闭</button></form>
  </dialog>
</div>

<style scoped>
.archive { max-width:1060px; margin:auto; padding:60px 30px 80px }
header { margin-bottom:36px }
h1,h2 { font-weight:700; line-height:1.3 }
h1 { font-size:clamp(32px,4vw,44px) }
h2 { font-size:clamp(26px,3vw,34px); margin-top:8px }
p { margin:12px 0 0; line-height:1.85; color:var(--vp-c-text-2) }
article { display:grid; grid-template-columns:1fr 1fr; align-items:center; gap:6%; padding:44px 0; border-top:1px solid var(--vp-c-divider) }
article:nth-of-type(even) img { grid-area:1/2 }
img { width:100%; height:auto; mix-blend-mode:darken }
span,a,button { color:var(--vp-c-brand-1); font-size:15px; font-weight:600 }
span { letter-spacing:.1em; font-size:14px }
small { display:block; margin:14px 0 18px; color:var(--vp-c-text-2); font:13px/1.6 ui-monospace,monospace }
footer { display:flex; gap:6px 24px; flex-wrap:wrap }
a,button { padding:8px 0 }
a:hover,button:hover { text-decoration:underline; text-underline-offset:4px }
dialog { margin:auto; background:var(--vp-c-bg); color:inherit; border:0; border-radius:13px; padding:24px; width:min(90%,380px) }
dialog::backdrop { background:#201f1d66 }
form { text-align:right; margin-top:12px }
@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  img { transition:transform .25s }
  img:hover { transform:scale(1.02) }
}
@media(max-width:760px) {
  .archive { padding:34px 20px }
  header { margin-bottom:24px }
  article { display:flex; flex-direction:column; gap:16px; padding:26px 0 }
  img { max-width:360px }
}
</style>
