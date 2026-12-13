<script setup>
definePageMeta({ layout:'blank' })
useSeoMeta({title:'Forno da Vila | Portfólio Dinblu', robots:'noindex'})
const favorites = [
  ['Margherita','Tomate fresco, mussarela derretida e manjericão na saída do forno.'],
  ['Calabresa','Fatias de calabresa, cebola em rodelas e azeitonas.'],
  ['Portuguesa','Presunto, ovo e cebola sobre o molho da casa.'],
  ['Quatro Queijos','Mussarela, gorgonzola, parmesão e catupiry até a borda.']
]
</script>

<template>
  <main>
    <div class="wrap">
      <section>
        <div>
          <b>FERMENTAÇÃO NATURAL · CURITIBA</b>
          <h1>Hoje é dia de pizza.</h1>
          <p>Massa artesanal, forno a lenha e até quatro sabores na mesma pizza. Qual vai ser a sua combinação?</p>
          <NuxtLink class="order" to="/portifolio/pizzaria/cardapio">Monte sua pizza →</NuxtLink>
        </div>
        <img src="/images/portfolio-pizza.jpg" alt="Pizza de tomate e manjericão sobre a bancada">
      </section>
      <h2 id="sabores">Favoritas da casa</h2>
      <div class="list">
        <NuxtLink v-for="([name,desc],i) in favorites" :key="name" :to="{path:'/portifolio/pizzaria/cardapio',query:{sabor:i+1}}">
          <strong>{{ name }} ↗</strong><small>{{ desc }}</small><b>A partir de R$ 35,00</b>
        </NuxtLink>
      </div>
      <section id="casa">
        <img src="/images/portfolio-forno.jpg" loading="lazy" alt="Pizza artesanal pronta para dividir">
        <div><b>NA NOSSA COZINHA</b><h2>A massa começa ontem.</h2>
          <p>Antes de abrir o salão, a gente já deixou a massa descansar por 24 horas. À noite, cada disco é aberto à mão, recebe uma concha de molho de tomate e vai direto para o forno a lenha.</p>
          <a class="order" href="#contato">Reserve sua mesa ↓</a>
        </div>
      </section>
      <section id="entrega">
        <div><h2>Hoje vai de sofá?</h2><p>Entregamos em Santa Felicidade, São Braz e Cascatinha. A entrega custa R$ 8 e leva de 40 a 60 minutos.</p></div>
        <div><h2>Passou pela vila?</h2><p>Retire no balcão, sem taxa. Escolha um horário e a gente assa a pizza perto da sua chegada.</p><NuxtLink class="order" to="/portifolio/pizzaria/cardapio">Abrir cardápio →</NuxtLink></div>
      </section>
    </div>
  </main>
</template>

<style scoped>
main {background:#fff4de;min-height:100vh;padding:4vw 0}
.wrap {color:#862e1b}
section {display:grid;grid-template-columns:1.2fr 1fr;gap:6%;align-items:center}
b {letter-spacing:.16em}
h1,h2 {font: bold clamp(65px,7vw,108px)/.96 Georgia,serif;letter-spacing:-.055em;margin:24px 0}
p {font-size:19px;max-width:42ch;line-height:1.65}
.order {display:inline-block;background:#ad341b;color:white;border-radius:8px;padding:16px 24px;font-weight:700;margin-top:28px}
h2 {font-size:42px;margin-top:64px}
.list {display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.list a {display:flex;justify-content:space-between;background:#ffe5b8;padding:22px;border-radius:16px;font-weight:700}
img {width:100%;aspect-ratio:1.1;object-fit:cover;border-radius:12px}
.list a {flex-direction:column;gap:18px}
.list strong {font:700 26px Georgia}
.list small {font-size:16px;line-height:1.6;font-weight:400}
.list b {font-size:13px;letter-spacing:0;margin-top:auto}
#casa,#entrega {margin-top:60px}
#casa h2,#entrega h2 {margin-top:16px}
#entrega {border-block:1px solid #ccac84;padding-block:30px}
.list a:hover {background:#ffcc82}
@media(max-width:700px){section{grid-template-columns:1fr;gap:25px}svg{max-width:320px;margin:auto}}
</style>
