<script setup>
definePageMeta({ layout:'blank' })
useSeoMeta({title:'Forno da Vila | Portfólio Dinblu', robots:'noindex'})
const favorites = ['Margherita','Calabresa','Portuguesa','Quatro Queijos']
</script>

<template>
  <main>
    <div class="wrap">
      <section>
        <div>
          <b>FORNO DA VILA</b>
          <h1>Hoje é dia de pizza.</h1>
          <p>Massa artesanal, forno a lenha e até quatro sabores na mesma pizza. Qual vai ser a sua combinação?</p>
          <NuxtLink class="order" to="/portifolio/pizzaria/cardapio">Monte sua pizza →</NuxtLink>
        </div>
        <PizzaPreview :flavors="[]" :slices="8"/>
      </section>
      <h2>Favoritas da casa</h2>
      <div class="list">
        <NuxtLink v-for="(name,i) in favorites" :key="name" :to="{path:'/portifolio/pizzaria/cardapio',query:{sabor:i+1}}">
          {{ name }} <span>↗</span>
        </NuxtLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
main {background:#fff4de;min-height:100vh;padding:5vw 0}
.wrap {color:#862e1b}
section {display:grid;grid-template-columns:1.2fr 1fr;gap:6%;align-items:center}
b {letter-spacing:.16em}
h1,h2 {font: bold clamp(65px,7vw,108px)/.96 Georgia,serif;letter-spacing:-.055em;margin:24px 0}
p {font-size:19px;max-width:42ch;line-height:1.65}
.order {display:inline-block;background:#ad341b;color:white;border-radius:40px;padding:16px 24px;font-weight:700;margin-top:28px}
h2 {font-size:42px;margin-top:64px}
.list {display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.list a {display:flex;justify-content:space-between;background:#ffe5b8;padding:22px;border-radius:16px;font-weight:700}
.list a:hover {background:#ffcc82}
@media(max-width:700px){section{grid-template-columns:1fr;gap:25px}svg{max-width:320px;margin:auto}}
</style>
