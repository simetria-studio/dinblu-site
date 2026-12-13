<script setup>
import PortfolioBooking from '~/components/PortfolioBooking.vue'
import { brands } from '~/data/portfolio'
const brand = brands.papelaria
import { NotebookPen, Pencil, BookOpen, Highlighter, Palette, Ruler, Plus, Minus } from '@lucide/vue'
definePageMeta({layout:'blank'})
useSeoMeta({title:'Folhinha Papelaria | Portfólio Dinblu',robots:'noindex'})
const categories = ['Todos','Cadernos','Escrita','Materiais']
const products = [
  ['Caderno pontilhado',1,3290,NotebookPen,'#f9d6df'],
  ['Lápis de cor · 12 cores',2,1890,Pencil,'#ffe3a2'],
  ['Estojo de aquarela',3,2790,Palette,'#cceddf'],
  ['Agenda semanal',1,3890,BookOpen,'#e0d4ff'],
  ['Marca-texto pastel',2,590,Highlighter,'#cce8ff'],
  ['Régua de 30 cm',3,450,Ruler,'#ffd7b3']
].map(([name,category,price,icon,color])=>({name,category,price,icon,color}))
const active = ref(0)
const quantities = reactive({})
const visible = computed(()=>products.filter(p=>!active.value || p.category===active.value))
const list = computed(()=>products.filter(p=>quantities[p.name]))
const total = computed(()=>list.value.reduce((sum,p)=>sum+p.price*quantities[p.name],0))
const currency = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})
const money = cents => currency.format(cents/100)
const kit = [products[0],products[1],products[5]]
const kitPrice = kit.reduce((value,p)=>value+p.price,0)
const kitAdded = computed(()=>kit.every(p=>quantities[p.name]>0))
function addKit() {
  kit.forEach(p=>{quantities[p.name]=(quantities[p.name] || 0)+1})
}
</script>
<template>
  <main>
    <div class="intro">
      <div><b>PAPELARIA DE BAIRRO · JUVEVÊ</b>
        <h1>Uma página em branco e mil ideias.</h1>
        <p>Cadernos para o semestre, cores para a tarde de sábado e aqueles pequenos achados que deixam a mesa mais bonita.</p>
        <a href="#catalogo">Montar minha lista ↓</a>
      </div>
      <img src="/images/portfolio-papel.jpg" alt="Lápis, canetas e materiais coloridos de papelaria">
    </div>
    <h2 id="catalogo">Escolha seus materiais</h2>
    <div class="layout">
      <section>
        <nav><button v-for="(cat,i) in categories" :key="cat" :aria-pressed="active===i" @click="active=i">{{ cat }}</button></nav>
        <div class="products">
          <article v-for="p in visible" :key="p.name">
            <div class="picture" :style="{background:p.color}"><component :is="p.icon" :size="76" :stroke-width="1.4"/></div>
            <h2>{{ p.name }}</h2>
            <div class="line"><b>{{ money(p.price) }}</b><button :aria-label="'Adicionar '+p.name" @click="quantities[p.name]=(quantities[p.name]||0)+1"><Plus :size="18"/></button></div>
          </article>
        </div>
      </section>
      <aside id="lista" aria-live="polite">
        <h2>Minha lista</h2>
        <p v-if="!list.length">Use o botão + para adicionar os materiais.</p>
        <div v-for="p in list" :key="p.name" class="entry">
          {{ p.name }}
          <div class="line"><button :aria-label="'Remover uma unidade de '+p.name" @click="quantities[p.name]--"><Minus :size="15"/></button>
            {{ quantities[p.name] }}
            <button :aria-label="'Adicionar uma unidade de '+p.name" @click="quantities[p.name]++"><Plus :size="15"/></button>
            <b>{{ money(p.price*quantities[p.name]) }}</b>
          </div>
        </div>
        <div class="line total">Total <b>{{ money(total) }}</b></div>
        <PortfolioBooking v-if="list.length" :brand="brand" label="Reservar para retirada" :order="list.map(p=>quantities[p.name]+' × '+p.name).join(', ')+' · '+money(total)" :choices="['Retirada no balcão','Embalagem para presente']"/>
      </aside>
    </div>
    <div id="escolar">
      <div><h2>Volta às aulas sem correria</h2><p>Comece com um caderno, uma caixa de lápis de cor e uma régua. Depois, ajuste as quantidades conforme a lista da escola.</p>
        <button @click="addKit">Adicionar kit escolar · {{ money(kitPrice) }}</button>
        <p v-if="kitAdded" role="status">Kit adicionado. <a href="#lista">Revisar minha lista ↑</a></p>
      </div>
      <div id="loja"><h2>Uma loja para testar cada cor</h2><p>A Folhinha nasceu no Juvevê, em uma rua de caminho para a escola. Nossa mesa de testes está sempre pronta para quem quer comparar a ponta de uma caneta ou a textura de um papel antes de escolher.</p><a href="#contato">Ver endereço e horários ↓</a></div>
    </div>
  </main>
</template>
<style scoped>
.intro,#escolar {display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:center}
.intro img {width:100%;aspect-ratio:1.3;object-fit:cover;border-radius:14px}
.intro b {color:#6438bd;font-size:12px;letter-spacing:.1em}
.intro p,#escolar p {line-height:1.7;margin:16px 0}
.intro a,#escolar a {font-weight:750;color:#6438bd;text-decoration:underline}
#catalogo,#escolar h2 {font-size:clamp(26px,3vw,40px);letter-spacing:-.04em;line-height:1.2}
#catalogo {margin:6vw 0 26px}
#escolar {margin-top:6vw;padding:4vw;background:#efe6ff;border-radius:14px}
@media(max-width:800px){.intro,#escolar{grid-template-columns:1fr}.intro img{aspect-ratio:2}#escolar{padding:26px}}

main {min-height:100vh;background:#fff9ed;padding:4vw 6vw 10vw;color:#302446}
header,.line,nav {display:flex;align-items:center;gap:10px}
header {font-weight:850;color:#6438bd;font-size:32px;letter-spacing:-.06em}
h1 {font-size:clamp(32px,4vw,62px);font-weight:800;letter-spacing:-.06em;margin:32px 0;line-height:1.1}
.layout,.products {display:grid;gap:20px;grid-template-columns:1fr 310px;align-items:start}
.products {grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch}
nav {flex-wrap:wrap;margin-bottom:20px}
button {padding:9px;background:#6438bd;color:white;border-radius:8px;cursor:pointer;font-weight:700}
nav button {padding:10px 15px;font-size:14px}
button:hover {background:#442083}
nav button[aria-pressed=false] {background:#eee5fa;color:#6438bd}
article,aside {background:white;padding:16px;border:1px solid #e8dfd5;border-radius:16px;display:flex;flex-direction:column;gap:14px}
aside {position:sticky;top:16px;padding:24px;font-size:14px}
aside h2,.total {font-size:20px}
.picture {display:grid;place-items:center;height:150px;border-radius:10px}
.picture svg {transform:rotate(-12deg)}
h2,.total {font-weight:800}
.line {margin-top:auto}
.line b:last-child,.line button:last-child {margin-left:auto}
.entry,.total {border-top:1px dashed #d0c6dc;padding-top:14px}
.entry .line {margin-top:8px}
@media(max-width:1100px){.products{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:800px){.layout{grid-template-columns:1fr}.products{gap:10px}article{padding:10px;font-size:14px}.picture{height:110px}.line{gap:4px}}
@media(max-width:380px){.products{grid-template-columns:1fr}}
</style>
