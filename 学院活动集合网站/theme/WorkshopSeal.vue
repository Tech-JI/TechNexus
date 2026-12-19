<script setup>
defineProps({ href: String })
const labels = {
  'vibe-coding':'</>', git:'Git', 'git-2-26su':'Git+', arch:'Arch', vim:'Vim', 'git-2025':'Git'
}
const icons = {
  '/workshops/missing': 'M24 49V29Q24 26 27 26H53Q56 26 56 29V49M24 49H56L60 54H20ZM35 34L30 38L35 42M45 34L50 38L45 42',
  '/workshops/bash': 'M24 25H56Q59 25 59 28V52Q59 55 56 55H24Q21 55 21 52V28Q21 25 24 25ZM21 33H59M27 29H28M33 29H34M29 39L35 44L29 49M40 49H49',
  '/workshops/vscode': 'M21 34L25 31L33 37L51 21L59 24V56L51 59L33 43L25 49L21 46L28 40ZM38 40L51 49V31Z',
  '/workshops/linux-install-party': 'M29 36C29 15 51 15 51 36C59 47 61 54 54 52L51 49C48 56 32 56 29 49L26 52C19 54 21 47 29 36ZM29 49Q30 37 40 37Q50 37 51 49M35 31V32M45 31V32M37 36L40 38L43 36M30 56L34 55M46 55L50 56',
  '/workshops/markdown': 'M22 27H58Q61 27 61 30V50Q61 53 58 53H22Q19 53 19 50V30Q19 27 22 27ZM26 46V34L32 41L38 34V46M50 34V46M45 41L50 46L55 41',
  '/workshops/latex': 'M27 59V21H45L54 30V59ZM45 21V31H54M45 36H34L41 43L34 50H46M34 54H46'
}
</script>

<template>
<svg class="seal" viewBox="0 0 80 80" aria-hidden="true">
  <circle cx="40" cy="40" r="37" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M10 40a30 30 0 0 0 60 0M13 32a28 28 0 0 1 54 0" stroke="currentColor" fill="none" stroke-dasharray="2 3"/>
  <path v-if="icons[href]" :d="icons[href]" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd" :fill="href === '/workshops/vscode' ? 'currentColor' : 'none'"/>
  <g v-else fill="currentColor">
    <path d="M36 18l4-4 4 4-4 4zM36 62l4-4 4 4-4 4z"/>
    <text x="40" y="47" text-anchor="middle">{{ labels[href.split('/').pop()] || '&lt;/&gt;' }}</text>
  </g>
</svg>
</template>

<style scoped>
.seal { color:#aa6925; font:600 20px Consolas,monospace; }
</style>
