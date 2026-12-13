<script setup>
import PortfolioBooking from '~/components/PortfolioBooking.vue'
import { brands } from '~/data/portfolio'
const brand = brands.academia
definePageMeta({layout:'blank'})
useSeoMeta({title:'Pulso Academia | Portfólio Dinblu',robots:'noindex'})
const days = ['Segunda','Terça','Quarta','Quinta','Sexta','Sábado']
const day = ref(0)
const schedule = [
  ['Funcional','Mobilidade','Bike indoor'],['Bike indoor','Treino de força','Funcional'],
  ['Mobilidade','Funcional','Treino de força'],['Funcional','Bike indoor','Mobilidade'],
  ['Treino de força','Mobilidade','Bike indoor'],['Funcional','Bike indoor']
]
const plans = [
  ['Sala livre','89','Musculação e área funcional, das 9h às 16h nos dias úteis.'],
  ['Completo','129','Todos os horários, aulas coletivas e acompanhamento na sala de musculação.'],
  ['Pulso Duo','219','Duas matrículas no plano completo. Cada pessoa treina no horário que preferir.']
]
const annual = ref(false)
</script>
<template>
  <main>
    <section class="intro">
      <div class="photo"></div>
      <header>PULSO<span>.</span><div><a href="#aulas">Aulas</a><a href="#planos">Planos</a><a href="#contato">Visite</a></div></header>
      <h1>Treine no<br>seu <span>ritmo.</span></h1>
      <a href="#espaco">Conheça o espaço ↓</a>
    </section>
    <section id="espaco">
      <div class="studio"></div>
      <div class="copy"><h2>Mais força<span>.</span></h2><p>Na sala de musculação, você escolhe entre pesos livres, máquinas e uma área para treinos funcionais.</p></div>
      <div class="copy"><h2>Mais fôlego<span>.</span></h2><p>Da primeira pedalada ao último sprint, acompanhe a batida nas aulas coletivas de bike indoor.</p></div>
    </section>
    <section id="aulas">
      <h2>Grade de aulas<span>.</span></h2>
      <nav><button v-for="(name,i) in days" :key="name" :aria-pressed="day===i" @click="day=i">{{ name }}</button></nav>
      <div aria-live="polite">
        <div v-for="(name,i) in schedule[day]" :key="name" class="class-row">
          <b>{{ (day===5 ? ['08:00','10:00'] : ['07:00','12:00','19:00'])[i] }}</b>{{ name }}
        </div>
      </div>
    </section>
    <section class="coach">
      <img src="/images/portfolio-treinador.jpg" loading="lazy" alt="Aluna durante um treino de musculação">
      <div><h2>O primeiro <span>treino.</span></h2>
        <p>Na sua primeira visita ao Cabral, um professor te acompanha pela academia. Você conhece os equipamentos, experimenta uma modalidade e conversa sobre os dias que cabem na sua rotina.</p>
        <PortfolioBooking :brand="brand"/>
      </div>
    </section>
    <section id="planos">
      <h2>Seus planos<span>.</span></h2>
      <nav><button :aria-pressed="!annual" @click="annual=false">Mensal</button><button :aria-pressed="annual" @click="annual=true">Anual · 10% de desconto</button></nav>
      <div class="plans">
        <article v-for="[name,price,desc] in plans" :key="name">
          <h3>{{ name }}</h3><p>{{ desc }}</p>
          <b>{{ (price * (annual ? 0.9 : 1)).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}) }}/mês</b>
          <small>{{ annual ? 'Compromisso de 12 meses' : 'Renovação mensal' }}</small>
          <PortfolioBooking :brand="brand" label="Conhecer o plano" :order="name+(annual?' · anual':' · mensal')" :choices="['Visita guiada','Conversa com professor']"/>
        </article>
      </div>
    </section>
  </main>
</template>
<style scoped>
header div {display:flex;gap:clamp(10px,3vw,28px);margin-left:auto}
header div a {font-size:clamp(12px,1.5vw,15px)}
.coach,.plans {display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:center}
.coach {padding:0 7vw 8vw}
.coach img {height:clamp(330px,42vw,600px);width:100%;object-fit:cover}
.coach h2 {font-size:clamp(40px,5vw,84px)}
.coach :deep(.book),.plans :deep(.book) {background:#c9ff31;color:#121313;margin-top:24px;border-radius:0}
#planos {padding:7vw;background:#202323}
.plans {grid-template-columns:repeat(3,1fr);gap:18px;align-items:stretch}
article {background:#111313;padding:28px;display:flex;flex-direction:column}
article h3,article b {font-size:24px;font-weight:850}
article p {font-size:16px;margin:14px 0 28px}
article b {margin-top:auto}
article small {margin-top:8px}
@media(max-width:960px){.coach,.plans{grid-template-columns:1fr}.coach img{object-position:center 28%}}

main {color:white;background:#101212}
.intro {position:relative;isolation:isolate;overflow:hidden;min-height:90svh;display:flex;flex-direction:column;justify-content:space-between;padding:4vw 7vw}
.photo,.studio {background:linear-gradient(90deg,#080d10dd,#080d1020),url('/images/portfolio-forca.jpg') center/cover}
.photo {position:absolute;inset:-15% 0;z-index:-1}
header,h1,h2 {font-weight:900;letter-spacing:-.065em;text-transform:uppercase;font-style:italic;line-height:.98}
header {display:flex;align-items:center;font-size:clamp(28px,4vw,50px)}
a {display:inline-block;color:#c9ff31;font-size:15px;font-weight:750;padding:20px 0}
header a {margin-left:auto;letter-spacing:0;text-transform:none;font-style:normal}
h1 {font-size:clamp(54px,11vw,170px)}
h2 {font-size:clamp(38px,7vw,110px)}
span,b {color:#c9ff31}
#espaco {position:relative;isolation:isolate}
.studio {position:sticky;top:0;height:100svh;margin-bottom:-100svh;z-index:-1;background-image:linear-gradient(90deg,#050a0bf5,#050a0b55),url('/images/portfolio-treino.jpg')}
.copy {min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:7vw}
p {max-width:43ch;font-size:clamp(17px,2vw,24px);margin-top:26px}
#aulas {padding:9vw 7vw 14vw}
nav {display:flex;flex-wrap:wrap;gap:10px;margin:40px 0}
button {font-weight:700;padding:10px 18px;border:1px solid #555;cursor:pointer}
button[aria-pressed=true],button:hover {background:#c9ff31;color:#101212}
.class-row {padding:24px 0;display:flex;gap:10vw;font-size:clamp(19px,3vw,40px);font-weight:750;border-top:1px solid #444}
@media(prefers-reduced-motion:no-preference){
  @supports (animation-timeline:view()){
    .intro {view-timeline-name:--hero}
    .photo {animation:zoom linear both;animation-timeline:--hero;animation-range:exit 0% exit 100%}
    .copy {animation:appear linear both;animation-timeline:view();animation-range:entry 0% entry 60%}
  }
}
@keyframes zoom {to {transform:translateY(22%) scale(1.18)}}
@keyframes appear {from {opacity:0;transform:translateY(50px)}}
@media(prefers-reduced-motion:reduce){.studio {position:absolute;inset:0;height:auto;margin:0}.copy{min-height:60vh}}
</style>
