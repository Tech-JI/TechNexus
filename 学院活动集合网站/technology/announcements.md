<script setup>
import { withBase } from 'vitepress'
import { announcements } from '../theme/announcements.js'
import WorkshopSeal from '../theme/WorkshopSeal.vue'
</script>

# 技术部公告

<div class="notices">
  <a v-for="item in announcements" :key="item.href" class="notice" :href="withBase(item.href)">
    <WorkshopSeal :href="item.workshop" />
    <div>
      <strong>{{ item.title }}</strong>
      <time :datetime="item.date">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>
        </svg>
        {{ item.date }}
      </time>
    </div>
  </a>
</div>

<style scoped>
.notices { display:grid; gap:22px; margin-top:32px; }
.notices .notice {
  display:flex; align-items:center; gap:24px; padding:26px 30px;
  background:white; border:1px solid #e8e4de; border-radius:13px;
  box-shadow:0 3px 8px #34260d0a,0 1px 2px #34260d08;
  color:var(--vp-c-text-1); text-decoration:none;
}
.seal { flex:none; width:84px; padding:6px; border-radius:50%; box-shadow:0 2px 7px #412d121c; }
strong { display:block; font-size:20px; line-height:1.45; }
time { display:flex; gap:7px; align-items:center; margin-top:7px; font-size:14px; color:var(--vp-c-text-2); }
.notice:is(:hover,:focus-visible) { border-color:#cea874; box-shadow:0 5px 15px #412d1212; }
.notice:is(:hover,:focus-visible) .seal { color:#347979; }
@media(max-width:600px){
  .notices { gap:16px; margin-top:24px; }
  .notices .notice { padding:19px 14px; gap:14px; }
  .seal { width:56px; padding:3px; }
  strong { font-size:16px; }
}
</style>
