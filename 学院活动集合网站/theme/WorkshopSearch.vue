<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import { workshops } from './workshops.js'

const props = defineProps({ inHeader: Boolean })
const field = ref(null)
function shortcut(e) {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing ||
      e.target.matches('input, textarea, select') || e.target.isContentEditable || document.querySelector('dialog[open]')) return
  e.preventDefault()
  field.value.focus()
}
if (props.inHeader) {
  onMounted(() => window.addEventListener('keydown', shortcut))
  onUnmounted(() => window.removeEventListener('keydown', shortcut))
}
const query = ref('')
const terms = computed(() => query.value.trim().toLowerCase().split(/\s+/).filter(Boolean))
const results = computed(() => workshops.filter(workshop => {
  const text = (workshop.name + ' ' + workshop.description).toLowerCase()
  return terms.value.every(term => text.includes(term))
}))

function close() {
  if (props.inHeader) query.value = ''
}
</script>

<template>
  <section class="workshop-search" :class="{ 'header-search': inHeader }"
    aria-label="搜索 Workshop" @keydown.esc="close">
    <div class="search-input">
      <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" stroke-width="1.6" fill="none"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg>
      <input ref="field" :aria-keyshortcuts="inHeader ? '/' : undefined" v-model="query" type="search" aria-label="搜索 Workshop" placeholder="搜索 Workshop" />
      <kbd v-if="inHeader" aria-hidden="true">/</kbd>
    </div>
    <div v-if="terms.length" class="results-panel">
      <p class="search-count" aria-live="polite">{{ results.length ? '共找到 ' + results.length + ' 场 Workshop' : '没有找到匹配的 Workshop' }}</p>
      <ul v-if="results.length" class="search-results">
        <li v-for="workshop in results" :key="workshop.href">
          <a :href="withBase(workshop.href)" @click="close">{{ workshop.name }}</a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.workshop-search { margin: 18px 0 0; }
.header-search { position: relative; width: clamp(240px, 24vw, 304px); margin: 0 0 0 auto; }
.header-search .results-panel { position: absolute; inset: calc(100% + 8px) 0 auto; max-height: 60vh; overflow: auto; padding: 8px; border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg); box-shadow: 0 8px 24px #233e5a26; }
.header-search:not(:focus-within) .results-panel { display: none; }
.search-input { display:flex; align-items:center; gap:10px; border:1px solid #928b81; border-radius:8px; padding:7px 11px; color:var(--vp-c-text-2); }
.search-input:focus-within { outline:2px solid var(--vp-c-brand-1); outline-offset:2px; }
.search-input input { flex:1; min-width:0; outline:none; font-size:16px; color:var(--vp-c-text-1); }
input::placeholder { color:#69645e; }
kbd { border:1px solid #928b81; padding:0 6px; border-radius:4px; line-height:21px; }
@media(max-width:959px){ kbd { display:none; } .header-search { width:min(270px,100%); } }
.search-count { margin: 10px 0 0; color: var(--vp-c-text-2); font-size: 14px; }
.search-results a { display: block; padding: 6px 8px; border-radius: 6px; }
.search-results a:hover { background: var(--vp-c-brand-soft); }
</style>
