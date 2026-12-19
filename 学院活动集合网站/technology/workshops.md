---
aside: false
---

<script setup>
import { withBase } from 'vitepress'
import { workshops } from '../theme/workshops.js'
import WorkshopSearch from '../theme/WorkshopSearch.vue'
import WorkshopSeal from '../theme/WorkshopSeal.vue'
</script>

# 技术部 Workshop

<div class="workshop-directory">
  <div>
    <WorkshopSearch />
    <div v-for="workshop in workshops" :key="workshop.href" class="activity-card">
      <a class="glass-link" :href="withBase(workshop.href)">
        <WorkshopSeal :href="workshop.href" />
        <strong>{{ workshop.name }}</strong>
        <small>{{ workshop.description }}</small>
      </a>
    </div>
  </div>
  <nav aria-label="Workshop 导航">
    <strong>Workshop 导航</strong>
    <a v-for="workshop in workshops" :key="workshop.href" :href="withBase(workshop.href)">{{ workshop.name }}</a>
  </nav>
</div>

<style scoped>
.workshop-directory .activity-card a { display:grid; grid-template-columns:68px 1fr; column-gap:20px; }
.seal { width:100%; grid-row:1/3; align-self:center; }
.activity-card a:hover .seal { color:#347979; }
@media(max-width:600px){
  .workshop-directory .activity-card a { grid-template-columns:46px 1fr; column-gap:12px; }
  .seal { align-self:start; }
}
</style>
