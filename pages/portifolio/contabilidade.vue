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
      <section>
        <div>
          <h1>Clareza para decidir o próximo passo.</h1>
          <p>Tenha um contador por perto desde a abertura da empresa até o fechamento de cada mês.</p>
          <a href="#servicos">Conheça os serviços ↓</a>
        </div>
        <img src="/images/portfolio-contabil.jpg" alt="Revisão dos documentos de uma empresa">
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
      <section id="processo">
        <div><strong>Os primeiros 30 dias</strong><h2>O que acontece depois da primeira conversa?</h2></div>
        <ol>
          <li><b>01 · Diagnóstico</b>Você apresenta a operação, a equipe e os desafios que quer resolver. Nós mapeamos as rotinas e preparamos a proposta.</li>
          <li><b>02 · Transição</b>Combinamos a entrega dos arquivos com o escritório anterior e organizamos os acessos e prazos em um calendário.</li>
          <li><b>03 · Primeiro fechamento</b>Em uma reunião, passamos pelos números do mês e definimos quais indicadores acompanhar de perto.</li>
        </ol>
      </section>
      <section id="equipe">
        <img src="/images/portfolio-equipe.jpg" alt="Equipe reunida para revisar um projeto" loading="lazy">
        <div><h2>Um escritório de bairro, também no digital.</h2>
          <p>O Norte começou no Água Verde, entre pequenas lojas e prestadores de serviços. Hoje, acompanhamos empresas de outras cidades com reuniões por vídeo e um responsável por cada conta.</p>
          <p>Se preferir conversar pessoalmente, o café fica por nossa conta.</p>
          <a href="#contato">Agende uma conversa ↓</a>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.accounting {background:#f7f8f1}
.wrap {color:#103f38}
img {width:100%;aspect-ratio:1.18;object-fit:cover;border-radius:12px}
li {padding:20px 0;line-height:1.75;border-bottom:1px solid #b7c8be}
li b {display:block;font-size:19px;margin-bottom:8px}
#processo {border-block:1px solid #ccd6ce}
section {display:grid;grid-template-columns:1fr 1fr;gap:7%;align-items:center;padding:68px 0}
h1,h2 {font-family:Georgia,serif;font-size:clamp(46px,5vw,78px);line-height:1.04;letter-spacing:-.045em}
h2 {font-size:38px;margin:18px 0}
p {font-size:18px;line-height:1.65;margin:22px 0}
a {display:inline-block;background:#154c43;color:white;padding:14px 22px;border-radius:8px}
button {display:flex;justify-content:space-between;width:100%;padding:16px 0;border-bottom:1px solid #ccdad0;cursor:pointer}
button[aria-pressed=true] {font-weight:800}
article {padding:12%;border-radius:24px;background:#154c43;color:white}
small {color:#bded9f}
@media(max-width:760px){section{grid-template-columns:1fr;gap:28px;padding:32px 0}}
</style>
