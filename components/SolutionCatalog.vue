<script setup>
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { solutions } from '~/solutions'

defineProps({ featured: Boolean })
const list = ref()
function move(direction) {
  const el = list.value
  const step = el.children[1].offsetLeft - el.children[0].offsetLeft
  const end = el.scrollWidth - el.clientWidth
  let left = el.scrollLeft + direction * step
  if (direction < 0 && el.scrollLeft < 2) left = end
  if (direction > 0 && el.scrollLeft >= end - 2) left = 0
  el.scrollTo({ left })
}
</script>

<template>
  <section class="wrap catalog">
    <div class="heading">
      <div>
        <span class="label">Produtos e serviços</span>
        <component :is="featured ? 'h2' : 'h1'">Encontre o sistema para o seu negócio</component>
      </div>
      <div v-if="featured" class="controls">
        <NuxtLink to="/solucoes">Ver todas</NuxtLink>
        <button aria-label="Solução anterior" @click="move(-1)"><ArrowLeft :size="20"/></button>
        <button aria-label="Próxima solução" @click="move(1)"><ArrowRight :size="20"/></button>
      </div>
    </div>
    <div ref="list" class="products" :class="{ slider: featured }">
      <NuxtLink v-for="s in solutions" :key="s.to" :to="s.to" class="product" :style="{ '--accent': s.color }">
        <div class="icons">
          <i><component :is="s.icon" :size="27" :stroke-width="1.8"/></i>
          <span v-if="s.name === 'DinbluFit'">Novo</span>
          <ArrowUpRight class="arrow" :size="21"/>
        </div>
        <h3>{{ s.name }}</h3>
        <p>{{ s.description }}</p>
      </NuxtLink>
    </div>
    <NuxtLink v-if="featured" class="more" to="/solucoes">Ver todas as soluções <ArrowRight :size="17"/></NuxtLink>
    <div class="help">
      <div>
        <h2>Qual solução combina com você?</h2>
        <p>Conte como funciona o seu negócio e a gente ajuda a escolher.</p>
      </div>
      <NuxtLink class="action" to="/contato">Fale com a Dinblu <ArrowRight :size="18"/></NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.catalog {padding:60px 0 80px}
.heading,.icons,.controls,button,.help,i,.more {display:flex;align-items:center}
.heading,.help {justify-content:space-between;gap:24px}
.heading {align-items:flex-end;margin-bottom:32px}
.label {display:flex;align-items:center;gap:10px;color:var(--blue);text-transform:uppercase;font-size:12px;font-weight:800;letter-spacing:.14em;margin-bottom:10px}
.label::before {content:'';width:26px;height:3px;border-radius:4px;background:currentColor}
h1,h2 {font-size:clamp(29px,2.8vw,40px);line-height:1.2;letter-spacing:-.045em;font-weight:750}
.controls {gap:10px}
.controls a,.more {font-weight:700;color:var(--blue);margin-right:16px;font-size:15px}
button {width:42px;height:42px;border-radius:50%;justify-content:center;border:1px solid #d6deeb;cursor:pointer}
button:hover {background:var(--blue);border-color:var(--blue);color:white}
.products {--count:4;--gap:20px;--width:calc((100% + var(--gap)) / var(--count) - var(--gap));display:grid;grid-template-columns:repeat(var(--count),var(--width));gap:var(--gap)}
.slider {grid-auto-flow:column;grid-auto-columns:var(--width);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
@media(prefers-reduced-motion:no-preference){.slider{scroll-behavior:smooth}}
.product {scroll-snap-align:start;border:1px solid #dce4ef;border-radius:18px;padding:25px;transition:border-color .2s}
.product:hover {border-color:var(--accent)}
i {justify-content:center;color:var(--accent);width:52px;height:52px;border-radius:14px;background:color-mix(in srgb,var(--accent) 10%,white)}
.icons span {margin-left:12px;border-radius:18px;color:#00855e;background:#ddf9ee;font-size:12px;font-weight:750;padding:3px 10px}
.arrow {margin-left:auto;color:#73839b}
.product:hover .arrow {color:var(--accent)}
h3 {font-weight:750;font-size:22px;letter-spacing:-.035em;margin:20px 0 6px}
p {font-size:15px;line-height:1.65;color:#51617a}
.more {display:none}
.help {background:#edf5ff;border-radius:22px;padding:48px;margin-top:72px}
.help h2 {font-size:30px;margin-bottom:10px}
@media(max-width:1100px){.products{--count:3}}
@media(max-width:850px){
  .products{--count:2}.help{align-items:start;flex-direction:column;padding:30px}
  .controls a {display:none}.more{display:flex;gap:10px;margin-top:22px}
}
@media(max-width:600px){
  .catalog{padding:40px 0}.products{--count:1;--gap:14px}.slider{--width:86%}
  .heading{gap:8px;margin-bottom:24px}.controls{gap:6px}button{width:35px;height:35px}
  .help{margin-top:40px}
}
</style>
