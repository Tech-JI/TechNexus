<script setup>
import { ref } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

const panel = ref(null)
const route = useRoute()
const { theme } = useData()

function goBack() {
  if (window.history.length > 1) window.history.back()
  else window.location.assign(withBase('/'))
}

function closeFromBackdrop(event) {
  const { left, right, top, bottom } = panel.value.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    panel.value.close()
  }
}
</script>

<template>
  <button class="organization-toggle" type="button" aria-label="导航" title="打开导航" aria-haspopup="dialog"
    aria-controls="organization-panel" @click="panel.showModal()">
    <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26"><path d="M3 6h20M3 13h20M3 20h20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
  </button>
  <button v-if="route.path !== withBase('/') && route.path !== withBase('/index.html')"
    class="history-back" type="button" aria-label="返回上一页" title="返回上一页" @click="goBack">
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M20 12H4m7-7-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
  </button>
  <dialog id="organization-panel" ref="panel" class="organization-panel"
    aria-labelledby="organization-panel-title" @click.self="closeFromBackdrop">
    <header>
      <h2 id="organization-panel-title">技术部</h2>
      <form method="dialog"><button type="submit" aria-label="关闭导航" autofocus>×</button></form>
    </header>
    <nav aria-label="网站导航" @click="$event.target.closest('a') && panel.close()">
      <template v-for="item in theme.nav" :key="item.link">
        <a v-if="item.link === '/technology/workshops'" :href="withBase('/technology/announcements')">技术部公告</a>
        <a :href="withBase(item.link)">{{ item.text }}</a>
      </template>
    </nav>
  </dialog>
</template>

<style scoped>

.organization-toggle,.history-back { position:fixed; z-index:45; top:10px; width:44px; height:44px; display:grid; place-items:center; border-radius:7px; }
.organization-toggle { left:max(calc(50% - 594px), calc(5% - 4px)); color:var(--vp-c-brand-1); }
.history-back { left:max(calc(50% - 534px), calc(5% + 56px)); border-radius:50%; background:var(--vp-c-bg-soft); }
.organization-toggle:hover,.history-back:hover { background:var(--vp-c-brand-soft); }
@media(max-width:480px){.organization-toggle{left:4px}.history-back{left:60px}}
.organization-panel {
  position: fixed;
  inset: 0 auto 0 0;
  width: min(248px, 82vw);
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 20px 12px;
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  overflow-y: auto;
}
.organization-panel::backdrop { background: rgb(24 45 73 / 32%); }
header { position: relative; display: grid; place-items: center; min-height: 44px; margin-bottom: 16px; }
header form { position: absolute; right: 0; }
h2 { font-size: 25px; line-height: 1.2; font-weight: 700; }
form button, nav a { padding: 8px 10px; border-radius: 8px; }
form button { font-size: 26px; line-height: 1; }
nav a { display: block; text-align: center; font-size: 18px; line-height: 1.5; }
nav a:hover, form button:hover { background: var(--vp-c-brand-soft); }

@media (prefers-reduced-motion: no-preference) {
  .organization-panel[open] { animation: panel-in 180ms ease-out; }
  .organization-panel::backdrop { animation: backdrop-in 180ms ease-out; }
  nav a, form button { transition: background-color 150ms ease; }
  @keyframes panel-in { from { transform: translateX(-100%); } }
  @keyframes backdrop-in { from { opacity: 0; } }
}
</style>
