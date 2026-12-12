<script setup>
definePageMeta({ layout:'blank' })
useSeoMeta({title:'Escritório de contabilidade | Portfólio Dinblu', robots:'noindex'})
const services = [
  ['Abrir uma empresa','Do registro ao primeiro documento fiscal, organizamos os passos para sua empresa começar a operar.'],
  ['Contabilidade mensal','Receba os relatórios do mês e acompanhe o calendário de obrigações da empresa.'],
  ['Assessoria contábil','Entenda os custos da operação e planeje os próximos investimentos com seu contador.'],
  ['Trocar de contador','Organizamos a transferência dos documentos e do histórico da sua empresa.'],
  ['Sair do MEI','Acompanhamos a mudança de categoria e explicamos o que muda nas rotinas da empresa.']
]
const current = ref(0)
</script>

<template>
  <main class="accounting">
    <div class="wrap">
      <div class="identity">Norte <span>Contabilidade</span></div>
      <section>
        <div>
          <h1>Clareza para decidir o próximo passo.</h1>
          <p>Tenha um contador por perto desde a abertura da empresa até o fechamento de cada mês.</p>
          <a href="#servicos">Conheça os serviços ↓</a>
        </div>
        <SegmentPhoto :tile="0"/>
      </section>
      <section id="servicos">
        <div>
          <h2>Como podemos ajudar?</h2>
          <button v-for="([name], i) in services" :key="name" :aria-pressed="i === current" @click="current=i">{{ name }} <span>→</span></button>
        </div>
        <article aria-live="polite">
          <small>0{{ current+1 }} / 05</small>
          <h2>{{ services[current][0] }}</h2>
          <p>{{ services[current][1] }}</p>
        </article>
      </section>
    </div>
  </main>
</template>

<style scoped>
.accounting {background:#f7f8f1}
.wrap {color:#103f38}
.identity {padding:28px 0;border-bottom:1px solid #ccd6ce;font-weight:800;font-size:24px}
.identity span {font-weight:450}
section {display:grid;grid-template-columns:1fr 1fr;gap:7%;align-items:center;padding:68px 0}
h1,h2 {font-family:Georgia,serif;font-size:clamp(46px,5vw,78px);line-height:1.04;letter-spacing:-.045em}
h2 {font-size:38px;margin:18px 0}
p {font-size:18px;line-height:1.65;margin:22px 0}
a {display:inline-block;background:#154c43;color:white;padding:14px 22px;border-radius:28px}
button {display:flex;justify-content:space-between;width:100%;padding:16px 0;border-bottom:1px solid #ccdad0;cursor:pointer}
button[aria-pressed=true] {font-weight:800}
article {padding:12%;border-radius:24px;background:#154c43;color:white}
small {color:#bded9f}
@media(max-width:760px){section{grid-template-columns:1fr;gap:28px;padding:32px 0}}
</style>
