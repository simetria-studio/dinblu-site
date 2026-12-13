<script setup>
import PortfolioBooking from '~/components/PortfolioBooking.vue'
import { brands } from '~/data/portfolio'
const brand = brands.pneus
import PortfolioWheel from '~/components/PortfolioWheel.vue'
definePageMeta({layout:'blank'})
useSeoMeta({title:'Vetor Pneus | Portfólio Dinblu',robots:'noindex'})
const sizes = ['175/70 R14','185/65 R15','205/55 R16','225/45 R17']
const models = [
  ['Vetor City', [349,395,445,null], 'Uso urbano'],
  ['Vetor Tour', [399,435,525,619], 'Viagens e estrada'],
  ['Vetor Sport', [null,null,579,689], 'Linha esportiva']
]
const size = ref(2)
const story = ref()
const angle = ref(0)
function rotate() {
  if (!story.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    angle.value = 0
    return
  }
  const {top,height} = story.value.getBoundingClientRect()
  angle.value = Math.min(1,Math.max(0,-top/height))*540
}
onMounted(()=>{ rotate(); window.addEventListener('scroll', rotate, {passive:true}) })
onBeforeUnmount(()=>window.removeEventListener('scroll',rotate))
</script>
<template>
  <main>
    <header><b>VETOR <span>PNEUS</span></b><nav><a href="#medida">Pneus</a><a href="#servicos">Serviços</a><a href="#contato">Oficina</a></nav></header>
    <section ref="story" class="story">
      <div class="visual"><PortfolioWheel :style="{transform:'rotate('+angle+'deg)'}"/></div>
      <div class="step"><h1>Pronto pra<br><span>rodar?</span></h1><p>Da cidade à estrada, encontre a sua próxima dupla ou o jogo completo.</p><a href="#medida">Escolher medida ↓</a></div>
      <div class="step"><h2>Encontre a <span>medida.</span></h2><p>Procure na lateral do pneu uma sequência como <strong>205/55 R16</strong>. Use essa referência para filtrar o catálogo.</p></div>
    </section>
    <section id="medida">
      <h2>Escolha a medida</h2>
      <div class="options">
        <button v-for="(label,i) in sizes" :key="label" :aria-pressed="size===i" @click="size=i">{{ label }}</button>
      </div>
      <div aria-live="polite">
        <article v-for="[name,prices,usage] in models.filter(m=>m[1][size])" :key="name">
          <div><h3>{{ name }}</h3><p>{{ usage }} · {{ sizes[size] }}</p></div>
          <b>R$ {{ prices[size] }},00 <small>por pneu</small></b>
          <PortfolioBooking :brand="brand" label="Reservar pneus" :order="name+' · '+sizes[size]" :choices="[1,2,4].map(q=>q+' un. · R$ '+(q*prices[size])+',00')"/>
        </article>
      </div>
    </section>
    <section id="servicos">
      <h2>Dentro da <span>oficina.</span></h2>
      <div class="boxes">
        <div><h3>01 / Montagem</h3><p>Já escolheu os pneus? Reserve o jogo e um horário para instalar na mesma visita.</p></div>
        <div><h3>02 / Balanceamento</h3><p>Conferimos o conjunto de roda e pneu em cada posição e registramos os ajustes realizados.</p></div>
        <div><h3>03 / Alinhamento</h3><p>A equipe compara as medidas do veículo antes e depois do serviço e entrega o relatório na saída.</p></div>
      </div>
      <div class="garage">
        <h2>Seu horário.<br>Seu box.</h2>
        <p>Estamos no Portão, com recepção ao lado da oficina e espaço para acompanhar o serviço.</p>
        <a href="#contato">Escolher horário ↓</a>
      </div>
    </section>
  </main>
</template>
<style scoped>
nav {display:flex;gap:18px}
nav a:hover {color:#ff6026}
#servicos {padding:7vw 6vw}
.boxes {display:grid;grid-template-columns:repeat(3,1fr);gap:3vw;margin:54px 0}
.boxes h3 {font-size:24px}
#servicos p {line-height:1.75;max-width:42ch;margin:20px 0}
.garage {background:linear-gradient(90deg,#101114 5%,transparent),url('/images/portfolio-pista.jpg') right center/cover;padding:7vw 4vw}
.garage h2 {font-size:clamp(40px,5vw,80px)}
.garage a {color:#ff8353}
@media(max-width:780px){.boxes{grid-template-columns:1fr}.garage{background-position:60% center;text-shadow:0 2px 6px black}}

main {background:#131416;color:white}
header,article {display:flex;align-items:center;justify-content:space-between;gap:15px;flex-wrap:wrap}
header {padding:28px 6vw;border-bottom:1px solid #393939}
header b,h1,h2,h3 {font-weight:900;font-style:italic;letter-spacing:-.055em;text-transform:uppercase;line-height:1}
header b {font-size:clamp(20px,3vw,34px)}
a {font-size:14px;font-weight:700}
span {color:#ff6026}
.story {display:grid;grid-template-columns:1fr 1fr}
.visual {grid-column:2;grid-row:1/3;position:sticky;top:0;height:95svh;display:grid;place-items:center;background:linear-gradient(110deg,transparent 34%,#ff511c 34%)}
svg {width:min(45vw,80svh);filter:drop-shadow(0 20px 20px #0008)}
.step {grid-column:1;padding:8vw 0 8vw 6vw;min-height:85svh;align-content:center}
h1 {font-size:clamp(40px,7vw,120px)}
h2 {font-size:clamp(36px,5.5vw,92px)}
.step p {margin:24px 0;font-size:clamp(16px,1.6vw,23px);max-width:34ch;color:#ddd}
.step a {display:inline-block;background:#ff6026;color:#111;padding:14px 22px}
#medida {background:#f5f5f3;color:#141518;padding:8vw 6vw 14vw}
.options {display:flex;gap:10px;flex-wrap:wrap;margin:30px 0}
button {padding:12px;border:1px solid #bbb;cursor:pointer;font-weight:700}
button:hover,button[aria-pressed=true] {background:#131416;color:white;border-color:#131416}
article {border-top:1px solid #ccc;padding:28px 0;font-size:clamp(21px,3vw,40px)}
article p,small {display:block;font-size:15px;margin-top:8px;font-weight:500}
@media(max-width:700px){
  .story {display:block}
  .visual {height:36svh;background:linear-gradient(110deg,#131416 48%,#ff511c 48%);z-index:1}
  svg {width:min(68vw,32svh)}
  .step {min-height:62svh;padding:7vw}
  h1 {font-size:11vw}
}
@media(prefers-reduced-motion:reduce){.visual{position:static}}
</style>
