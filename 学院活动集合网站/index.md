---
layout: page
title: 技术部
head:
  - - script
    - {}
    - |
      const isHomepage = () => location.pathname === '/' || location.pathname === '/index.html';
      const navigation = performance.getEntriesByType('navigation')[0];
      if (isHomepage() && location.hash && navigation?.type === 'reload') {
        history.replaceState(history.state, '', location.pathname + location.search);
      }
      const shouldResetScroll = () => isHomepage() && !location.hash;
      if (shouldResetScroll() && 'scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      window.addEventListener('pageshow', () => {
        if (!shouldResetScroll()) return;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (shouldResetScroll()) window.scrollTo({ top: 0, behavior: 'instant' });
        }));
      });
---

<script setup>
import { withBase } from 'vitepress'
import { workshops, recentWorkshops } from './theme/workshops.js'
import { announcements } from './theme/announcements.js'
</script>

<style scoped>
.portal { width:min(1180px,90%); margin:clamp(40px,5vw,76px) auto 52px; }
header { margin-bottom:clamp(40px,5vw,72px); }
.identity,.heading,.entry,footer { display:flex; align-items:center; gap:22px; }
h1 { font-size:clamp(36px,4vw,54px); line-height:1.2; font-weight:700; }
.identity span { border-left:1px solid #aaa59b; padding-left:22px; font-size:19px; }
header p { margin-top:16px; font-size:19px; line-height:1.7; }
p,time,.identity span,footer { color:var(--vp-c-text-2); }
.columns { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,31%); gap:clamp(40px,5vw,76px); }
.heading,footer { justify-content:space-between; }
.heading { border-bottom:1px solid #bbb6ae; padding-bottom:20px; gap:8px; }
h2 { font-size:clamp(20px,2vw,27px); line-height:1.4; font-weight:700; }
.heading a,svg { color:var(--vp-c-brand-1); }
.entry { min-height:120px; padding:20px 0; border-bottom:1px solid var(--vp-c-divider); line-height:1.6; }
.entry:hover strong,.heading a:hover { color:var(--vp-c-brand-1); text-decoration:underline; text-underline-offset:5px; }
.entry svg { flex:none; width:42px; }
strong { display:block; font-size:21px; }
.entry p { margin-top:4px; }
.news strong { font-size:17px; margin-top:4px; }
time { font-size:15px; font-variant-numeric:tabular-nums; }
.campus { width:100%; margin-top:-48px; pointer-events:none; }
footer { margin-top:40px; font-size:14px; }
@media(max-width:960px){
.columns { grid-template-columns:1fr; gap:44px; }
.entry { min-height:0; gap:16px; }
.news .entry div { display:flex; flex-direction:column; }
footer { margin-top:30px; }
.campus { height:150px; object-fit:cover; }
}
@media(max-width:640px){
.identity { align-items:start; flex-direction:column; gap:10px; }
.identity span { border:none; padding:0; font-size:14px; }
header p,.entry p,.heading a { font-size:14px; }
.entry svg { width:30px; margin-top:1px; }
.entry { align-items:start; gap:12px; }
strong { font-size:17px; }
h2 { font-size:18px; }
.heading { padding-bottom:12px; }
}
@media(prefers-reduced-motion:no-preference){ header,.columns { animation:page-arrive 250ms ease-out; } }
</style>

<main class="portal">
  <header>
    <div class="identity"><h1>技术部</h1><span>上海交通大学 · 张江理工国际学院学生会</span></div>
    <p>从工具入门到项目实践，和同学一起探索技术。</p>
  </header>
  <div class="columns">
    <section>
      <div class="heading"><h2 id="workshops">近期 Workshop</h2><a :href="withBase('/technology/workshops')">全部 {{ workshops.length }} 场 ↗</a></div>
      <a v-for="w in recentWorkshops" :key="w.href" class="entry" :href="withBase(w.href)">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <g v-if="w.href.includes('/git')"><circle cx="10" cy="7" r="4"/><circle cx="10" cy="33" r="4"/><circle cx="30" cy="17" r="4"/><path d="M10 11v18m0-5c3-8 10-7 16-7"/></g>
          <path v-else-if="w.href.endsWith('/missing')" d="M5 29V9q0-3 3-3h24q3 0 3 3v20M5 29h30l3 4q0 2-3 2H5q-3 0-3-2z"/>
          <path v-else d="M5 8l12 11L5 30m16 0h14"/>
        </svg>
        <div><strong>{{ w.name }}</strong><p>{{ w.description }}</p></div>
      </a>
    </section>
    <section class="news">
      <div class="heading"><h2 id="announcements">技术部公告</h2><a :href="withBase('/technology/announcements')">全部公告 ↗</a></div>
      <a v-for="a in announcements.slice(0,5)" :key="a.href" class="entry" :href="withBase(a.href)">
        <div><time :datetime="a.date">{{ a.date.replaceAll('-', '.') }}</time><strong>{{ a.title }}</strong></div>
      </a>
    </section>
  </div>
  <footer>© 2026 技术部</footer>
</main>
<img class="campus" src="/campus.svg" alt="" />
