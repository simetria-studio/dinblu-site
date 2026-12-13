<script setup>
import { ArrowRight, ChevronLeft } from '@lucide/vue'
import { solutions } from '~/solutions'

const props = defineProps({
  service: String, label: String, title: String, accent: String, intro: String,
  action: String, heading: String, examples: Array, question: String, prompt: String
})
const product = solutions.find(item => item.name === props.service)
const contact = { path: '/contato', query: { solucao: props.service } }
useSeoMeta({ title: props.label + ' | Dinblu', description: props.intro })
</script>

<template>
  <main class="inside service" :style="{ '--tone': product.color }">
    <section class="wash">
      <div class="wrap split">
        <div>
          <NuxtLink class="backlink" to="/solucoes"><ChevronLeft :size="16"/> Todas as soluções</NuxtLink>
          <div class="eyebrow"><component :is="product.icon" :size="22"/> {{ label }}</div>
          <h1>{{ title }} <span>{{ accent }}</span></h1>
          <p>{{ intro }}</p>
          <div class="choices">
            <NuxtLink class="action" :to="contact">{{ action }} <ArrowRight :size="18"/></NuxtLink>
            <a href="#exemplos" class="outline-link">Ver exemplos</a>
          </div>
        </div>
        <slot name="visual"><SegmentPhoto :tile="8"/></slot>
      </div>
    </section>
    <div class="wrap">
      <section v-if="$slots.gallery" id="exemplos" class="block-space">
        <slot name="gallery"/>
      </section>
      <section v-if="examples?.length" :id="$slots.gallery ? undefined : 'exemplos'" class="block-space">
        <h2>{{ heading }}</h2>
        <div class="trio">
          <article v-for="[icon, name, description] in examples" :key="name">
            <component :is="icon" :size="28" :color="product.color"/>
            <h3>{{ name }}</h3>
            <p>{{ description }}</p>
          </article>
        </div>
      </section>
      <slot/>
      <section class="banner">
        <div><h2>{{ question }}</h2><p>{{ prompt }}</p></div>
        <NuxtLink class="action" :to="contact">{{ action }} <ArrowRight :size="18"/></NuxtLink>
      </section>
    </div>
  </main>
</template>

<style scoped>
.service .wash {background:linear-gradient(115deg,#f5f9ff 32%,color-mix(in srgb,var(--tone) 9%,white))}
.service .split {grid-template-columns:minmax(0,1.08fr) minmax(0,1fr)}
.service .banner p {max-width:66ch}
@media(max-width:900px){.service .split{grid-template-columns:minmax(0,1fr)}}
</style>
