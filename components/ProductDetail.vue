<script setup>
import { ArrowRight, ChevronLeft } from '@lucide/vue'
import { solutions } from '~/solutions'
import SegmentList from './SegmentList.vue'

const props = defineProps({ name: String, product: Object, tile: Number })
const solution = solutions.find(s => s.name === props.name)
const { hero, sections, plansHeading, plans, volumesHeading, volumes, extras, modules } = props.product
const contact = { path: '/contato', query: { solucao: props.name } }
useSeoMeta({ title: props.name + ' | ' + hero.label, description: hero.intro || hero.title })
</script>

<template>
  <main class="inside" :style="{ '--tone': solution.color }">
    <section class="wash">
      <div class="wrap" :class="tile ? 'split' : 'centered'">
        <div>
          <NuxtLink class="backlink" to="/solucoes"><ChevronLeft :size="16"/> Todas as soluções</NuxtLink>
          <div class="eyebrow"><component :is="solution.icon" :size="22"/> {{ name }} · {{ hero.label }}</div>
          <h1>{{ hero.title }}</h1>
          <p v-if="hero.intro">{{ hero.intro }}</p>
          <div class="choices">
            <NuxtLink class="action" :to="contact">{{ hero.contact }} <ArrowRight :size="18"/></NuxtLink>
            <a href="#recursos" class="outline-link">{{ hero.resources }}</a>
            <a href="#planos" class="outline-link">Ver planos</a>
          </div>
        </div>
        <SegmentPhoto v-if="tile" :tile="tile"/>
      </div>
    </section>
    <div class="wrap">
      <section v-for="(section, index) in sections" :id="index === 0 ? 'recursos' : undefined"
               :key="index" class="block-space feature">
        <div v-if="section.label" class="eyebrow">{{ section.label }}</div>
        <SegmentList v-if="section.tags" :section="section"/>
        <template v-else>
          <h2>{{ section.title }}</h2>
          <p v-if="section.intro">{{ section.intro }}</p>
        </template>
        <ul v-if="section.items" class="checklist">
          <li v-for="item in section.items" :key="item">{{ item }}</li>
        </ul>
        <div v-if="section.cards" class="trio" :class="{ paired: [2,4].includes(section.cards.length) || section.cards[0].terms }">
          <article v-for="card in section.cards" :key="card.title" :class="{ wide: card.stat || section.cards.length === 1 }">
            <h3>{{ card.title }}</h3>
            <p v-if="card.description">{{ card.description }}</p>
            <dl v-if="card.terms">
              <div v-for="[code, meaning] in card.terms" :key="code">
                <dt>{{ code }}</dt><dd>{{ meaning }}</dd>
              </div>
            </dl>
            <ul v-if="card.items" class="checklist">
              <li v-for="item in card.items" :key="item">{{ item }}</li>
            </ul>
            <strong v-if="card.stat">{{ card.stat }}</strong>
          </article>
        </div>
      </section>
      <PlanCompare id="planos" :heading="plansHeading" :plans="plans" :product="name"/>
      <PlanCompare v-if="volumes" :heading="volumesHeading" :plans="volumes" :product="name"/>
      <section v-if="extras" class="block-space">
        <div class="eyebrow">{{ extras.label }}</div>
        <h2>{{ extras.title }}</h2>
        <p>{{ extras.intro }}</p>
        <ul class="tags"><li v-for="item in modules" :key="item">{{ item }}</li></ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
main {padding-bottom:64px}
.centered {padding-block:52px;text-align:center}
.centered h1 {max-width:24ch;margin:auto}
.centered .backlink,.centered p {margin-inline:auto}
.centered .choices,.centered .eyebrow {justify-content:center}
.feature + .feature {border-top:1px solid #e1ebf6;padding-top:clamp(32px,4vw,56px)}
.feature > p {max-width:85ch}
.trio article h3 {margin:0}
.wide {grid-column:1/-1}
.tags,.checklist,dl {display:grid;gap:12px;margin:20px 0 0;padding:0;list-style:none}
.tags {display:flex;flex-wrap:wrap;gap:8px}
.tags li,dl div {background:#f2f7ff;padding:10px 14px;border-radius:10px}
.tags li {font-size:14px;font-weight:600}
.checklist li {display:flex;gap:10px;line-height:1.55;color:#304b6c}
.checklist li::before {content:'✓';color:var(--blue);font-weight:800}
dt,strong {font-weight:750;color:var(--blue)}
dd {margin:4px 0 0;font-size:14px;color:#4b6079}
strong {display:block;margin-top:14px}
@media(min-width:540px){dl {grid-template-columns:1fr 1fr}}
@media(min-width:701px){
  .trio.paired,.feature > .checklist,.wide .checklist {grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(min-width:701px) and (max-width:1000px){.inside .trio {grid-template-columns:1fr 1fr}}
</style>
