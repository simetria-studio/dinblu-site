<script setup>
import { brands } from '~/data/portfolio'
import PortfolioFooter from '~/components/PortfolioFooter.vue'
const route = useRoute()
const brand = computed(()=>brands[route.path.split('/')[2]])
</script>
<template>
  <div id="inicio" :style="{'--brand':brand?.color,'--paper':brand?.paper,'--display':brand?.font || 'system-ui, sans-serif'}">
    <div class="demo">
      <NuxtLink to="/solucoes/desenvolvimento-sites#exemplos">← Voltar aos exemplos</NuxtLink>
      <span>Site de demonstração</span>
      <NuxtLink to="/contato?solucao=Sites">Quero um site assim ↗</NuxtLink>
    </div>
    <header v-if="brand?.links && !route.path.includes('cardapio')" class="brand">
      <b>{{ brand.name }}</b>
      <nav><a v-for="[label,id] in brand.links" :key="id" :href="'#'+id">{{ label }}</a><a href="#contato">Contato</a></nav>
    </header>
    <slot/>
    <PortfolioFooter v-if="brand" :brand="brand"/>
  </div>
</template>
<style scoped>
.demo,.brand,nav {display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:600}
.demo {padding:12px 6%;font-size:13px;background:#0b2144;color:white}
.brand {padding:24px 6%;background:var(--paper);color:var(--brand);border-bottom:1px solid #0001;flex-wrap:wrap}
b {font:700 clamp(26px,3vw,40px)/1 var(--display);letter-spacing:-.045em}
nav {gap:clamp(12px,2.4vw,36px);font-size:14px;flex-wrap:wrap}
a:hover {text-decoration:underline;text-underline-offset:5px}
@media(max-width:600px){.demo{font-size:12px}.demo span{display:none}.brand{gap:20px}nav{font-size:12px}}
</style>
