<script setup>
import PortfolioWheel from '~/components/PortfolioWheel.vue'
import { ArrowUpRight, NotebookPen } from '@lucide/vue'

const types = ['Todos', 'Institucionais', 'Interativos', 'Com efeitos de rolagem']
const filter = ref(0)
const sites = [
  ['contabilidade', 'Contabilidade', 1, 'Conheça os serviços do escritório e escolha o que precisa para sua empresa.'],
  ['pizzaria', 'Pizzaria', 2, 'Monte uma pizza por tamanho e sabor e confira o valor do pedido.'],
  ['academia', 'Academia', 3, 'Role para explorar os treinos e consulte a grade de aulas por dia.'],
  ['advocacia', 'Escritório de advocacia', 1, 'Conheça o escritório e consulte as áreas de atuação.'],
  ['papelaria', 'Papelaria', 2, 'Filtre o catálogo e monte uma lista de compras com quantidades e preços.'],
  ['pneus', 'Loja de pneus', 3, 'Veja a roda girar com a página e encontre pneus pela medida.']
]
const visible = computed(() => sites.filter(site => !filter.value || site[2] === filter.value))
</script>

<template>
  <h2>Sites por segmento</h2>
  <p>Abra uma demonstração e experimente a navegação de cada site.</p>
  <div class="filters" role="group" aria-label="Tipo de site">
    <button v-for="(type,i) in types" :key="type" :aria-pressed="filter === i" @click="filter = i">{{ type }}</button>
  </div>
  <div class="gallery">
    <NuxtLink v-for="[slug,title,type,copy] in visible" :key="slug" :to="'/portifolio/' + slug">
      <div class="cover" :class="slug" aria-hidden="true">
        <template v-if="slug === 'contabilidade'"><b>Norte<small>Contabilidade</small></b><SegmentPhoto :tile="0"/></template>
        <template v-else-if="slug === 'pizzaria'"><b>Forno<br>da Vila</b><PizzaPreview :flavors="[]" :slices="8"/></template>
        <b v-else-if="slug === 'academia'">PULSO<span>.</span></b>
        <b v-else-if="slug === 'advocacia'">Almeida<br>&amp; Prado<small>Advocacia</small></b>
        <template v-else-if="slug === 'papelaria'"><NotebookPen :size="42"/><b>Folhinha</b></template>
        <template v-else><b>VETOR<small>PNEUS</small></b><PortfolioWheel/></template>
      </div>
      <div class="info">
        <h3>{{ title }} <ArrowUpRight :size="20" aria-hidden="true"/></h3>
        <p>{{ copy }}</p>
      </div>
    </NuxtLink>
  </div>
</template>

<style scoped>
.filters {display:flex;flex-wrap:wrap;gap:8px;margin:22px 0}
button {border:1px solid #d6e2f3;padding:9px 14px;border-radius:7px;font-weight:650;font-size:14px;cursor:pointer}
button:hover {border-color:var(--blue)}
button[aria-pressed=true] {background:var(--blue);color:white;border-color:var(--blue)}
.gallery {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.gallery a {overflow:hidden;border:1px solid #dce5f1;border-radius:14px;transition:border-color .2s,box-shadow .2s}
.gallery a:hover {border-color:#87aff9;box-shadow:0 8px 24px #10367010}
.info {padding:20px}
.info h3 {display:flex;align-items:center;justify-content:space-between;font-size:20px;margin:0}
.info svg {color:var(--blue)}
.info p {font-size:14px;margin-top:8px;line-height:1.6}
.cover {container-type:inline-size;position:relative;overflow:hidden;display:flex;align-items:center;padding:0 7%;aspect-ratio:2;line-height:1}
.cover b {font-size:11cqw;letter-spacing:-.05em}
.cover small {display:block;font:600 3.5cqw system-ui;letter-spacing:.12em;text-transform:uppercase;margin-top:7px}
.contabilidade {background:#e4efe7;color:#154c43}
.contabilidade .photo {position:absolute;right:-10%;width:57%;aspect-ratio:1;border-radius:50%}
.pizzaria {background:#fff0cd;color:#862e1b;font-family:Georgia,serif}
.pizzaria svg,.pneus svg {position:absolute;width:56%;right:-6%;transform:rotate(-14deg)}
.academia {background:linear-gradient(90deg,#080e13b3,transparent),url('/images/portfolio-forca.jpg') center 45%/cover;color:white;font-style:italic}
.academia b {font-size:16cqw;font-weight:900}
.academia span {color:#d0ff30}
.advocacia {background:linear-gradient(90deg,#12212f 32%,transparent 85%),url('/images/portfolio-advocacia.jpg') 0 38%/cover;color:#fae4ba;font-family:Georgia,serif}
.advocacia b {font-weight:400}
.papelaria {background:repeating-linear-gradient(#fff0de 0 24px,#edcfd0 24px 25px);justify-content:center;color:#6438bd;gap:12px}
.papelaria b {font-weight:800;font-size:13cqw}
.pneus {background:linear-gradient(112deg,#161719 58%,#ff511c 58%);color:white;font-style:italic}
.pneus small {color:#ff703b}
@media(max-width:950px){.gallery{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.gallery{grid-template-columns:1fr}.filters button{font-size:13px;padding:8px 10px}}
</style>
