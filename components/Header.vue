<script setup>
import { ChevronDown, CircleUserRound, Menu, X, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { solutions, clientUrl } from '~/solutions'

const mobile = ref(false)
const expanded = ref(false)
const header = ref()
const menuButton = ref()
const solutionsButton = ref()
const route = useRoute()
const featured = solutions.filter(s => ['/solucoes/dinblu-web', '/solucoes/dinblu-fit'].includes(s.to))
const systems = solutions.filter(s => s.to.startsWith('/solucoes/dinblu-'))
const services = solutions.filter(s => !systems.includes(s))

function close() {
  mobile.value = expanded.value = false
}
function escapeMenu() {
  if (expanded.value) {
    expanded.value = false
    solutionsButton.value.focus()
  } else if (mobile.value) {
    mobile.value = false
    menuButton.value.focus()
  }
}
function outside(event) {
  if (!event.composedPath().includes(header.value)) close()
}
watch(() => route.fullPath, close)
onMounted(() => document.addEventListener('click', outside))
onBeforeUnmount(() => document.removeEventListener('click', outside))
</script>

<template>
  <header ref="header" class="wrap bar" @keydown.esc="escapeMenu" @focusout="event => event.relatedTarget && !header.contains(event.relatedTarget) && close()">
    <NuxtLink to="/" @click="close"><img src="/images/logo.png" width="116" alt="Dinblu"></NuxtLink>
    <button ref="menuButton" class="toggle" :aria-expanded="mobile" aria-controls="main-nav" aria-label="Menu principal" @click="mobile ? close() : mobile = true">
      <component :is="mobile ? X : Menu" :size="21"/>
    </button>
    <nav id="main-nav" :class="{ mobile }" aria-label="Principal">
      <NuxtLink class="item" to="/" @click="close">Início</NuxtLink>
      <button ref="solutionsButton" class="item" :aria-expanded="expanded" aria-controls="solutions-panel" @click="expanded = !expanded">
        Soluções <ChevronDown :size="15"/>
      </button>
      <div v-show="expanded" id="solutions-panel" class="dropdown">
        <div class="systems">
          <h2>Sistemas</h2>
          <NuxtLink v-for="s in systems" :key="s.to" :to="s.to" :style="{ '--accent': s.color }" @click="close">
            <span><component :is="s.icon" :size="18"/></span>{{ s.name }}
          </NuxtLink>
        </div>
        <div class="services">
          <h2>Desenvolvimento</h2>
          <NuxtLink v-for="s in services" :key="s.to" :to="s.to" :style="{ '--accent': s.color }" @click="close">
            <span><component :is="s.icon" :size="18"/></span>{{ s.name }}
          </NuxtLink>
        </div>
        <NuxtLink class="all" to="/solucoes" @click="close">Todas as soluções <ArrowRight :size="16"/></NuxtLink>
      </div>
      <div class="featured">
        <NuxtLink v-for="s in featured" :key="s.to" :to="s.to" :style="{ '--accent': s.color }" @click="close">
          <component :is="s.icon" :size="17" aria-hidden="true"/>{{ s.name }}
        </NuxtLink>
      </div>
      <NuxtLink class="item" to="/sobre" @click="close">Sobre nós</NuxtLink>
      <a class="login" :href="clientUrl"><CircleUserRound :size="19"/> Área do cliente</a>
    </nav>
    <NuxtLink class="action" to="/contato" @click="close">Fale conosco <ArrowUpRight :size="17"/></NuxtLink>
  </header>
</template>

<style scoped>
.bar,nav,.featured,button,a,.dropdown span {display:flex;align-items:center}
.bar,.dropdown {background:white;border:1px solid #dfe8f4;box-shadow:0 5px 24px #143c7410,0 2px 5px #143c7408}
.bar {position:fixed;inset:10px 0 auto;z-index:100;width:min(96%,1260px);height:66px;padding:0 12px 0 22px;border-radius:24px;gap:20px;font-size:14px;font-weight:600;white-space:nowrap}
nav {flex:1;gap:6px;margin-left:clamp(8px,2.6vw,44px)}
button,a {gap:7px;cursor:pointer;transition:color .18s,background .18s}
.item,.featured a,.toggle {border-radius:24px;min-height:40px;padding:0 14px}
.item:hover,.item.router-link-exact-active,.item[aria-expanded=true] {background:#f1f5fb;color:var(--blue)}
.item svg {transition:transform .2s}
.item[aria-expanded=true] svg {transform:rotate(180deg)}
.featured {gap:7px;margin-inline:6px}
.featured a,.dropdown span {color:color-mix(in srgb,var(--accent) 85%,#081b36);background:color-mix(in srgb,var(--accent) 8%,white);justify-content:center;font-weight:750}
.featured a:hover,.featured a.router-link-exact-active {background:var(--accent);color:white}
.login {margin-left:auto;border-left:1px solid #dde6f2;padding:5px 0 5px 20px}
.login:hover,.all {color:var(--blue)}
.bar .action {border-radius:24px;min-height:44px;padding:0 18px;font-size:14px;gap:9px}
.dropdown {position:absolute;top:calc(100% + 9px);left:50%;transform:translateX(-50%);width:min(900px,94vw);display:grid;grid-template-columns:3fr 1.3fr;padding:22px 24px 0;border-radius:22px;box-shadow:0 18px 52px #0a2f5924;max-height:calc(100dvh - 98px);overflow:auto}
.dropdown h2 {grid-column:1/-1;font-size:12px;color:#536985;font-weight:750;letter-spacing:.09em;text-transform:uppercase;margin:0 8px 10px}
.systems {display:grid;grid-template-columns:repeat(3,1fr);padding-right:16px}
.services {padding-left:16px;border-left:1px solid #e5ecf6}
.dropdown a {padding:8px;gap:10px;border-radius:12px}
.dropdown span {width:34px;height:34px;border-radius:10px}
.dropdown a:hover,.dropdown .router-link-exact-active {background:#f5f8fd;color:var(--blue)}
.dropdown .all {grid-column:1/-1;border-top:1px solid #e5ecf6;margin-top:16px;padding:15px 8px;border-radius:0;justify-content:center}
.toggle {display:none}
@media(max-width:1180px){
  .bar {gap:14px;padding-left:14px}
  nav {margin:0;gap:3px}
  .item,.featured a {padding-inline:10px}
  .login {padding-left:12px}
}
@media(max-width:1050px){
  nav {display:none}
  .bar {gap:8px;padding:0 10px 0 13px}
  .toggle {display:flex;order:1;padding:0;justify-content:center;width:40px;background:#f1f5fb}
  .bar img {width:100px}
  .bar .action {margin-left:auto;font-size:13px;padding:0 12px;min-height:40px}
  .mobile {display:flex;position:absolute;inset:calc(100% + 8px) 0 auto;background:white;flex-direction:column;align-items:stretch;padding:14px;max-height:calc(100dvh - 98px);overflow:auto;box-shadow:0 15px 40px #13264122;border:1px solid #dfe8f4;border-radius:22px}
  .item {justify-content:space-between;min-height:44px;border-radius:12px}
  .featured {margin:6px 0;flex-wrap:wrap}
  .featured a {flex:1;min-height:44px}
  .login {margin:6px 0 0;border:0;border-top:1px solid #e5ecf6;padding:16px 10px 6px}
  .dropdown {position:static;transform:none;width:auto;grid-template-columns:1fr;box-shadow:none;padding:12px 0 0;border:0;overflow:visible;max-height:none}
  .systems,.services {display:grid;grid-template-columns:repeat(auto-fit,minmax(152px,1fr));padding:0;border:0}
  .services {margin-top:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
  .dropdown a {font-size:13px;padding:6px;gap:6px}
  .dropdown .all {margin-top:6px}
}
</style>
