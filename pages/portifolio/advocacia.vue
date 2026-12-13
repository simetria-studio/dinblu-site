<script setup>
definePageMeta({layout:'blank'})
useSeoMeta({title:'Almeida & Prado Advocacia | Portfólio Dinblu', robots:'noindex'})
const areas = [
  ['Empresarial', 'Acompanhamos a constituição de sociedades, a negociação entre sócios e a revisão de contratos comerciais.'],
  ['Imobiliário', 'Atuamos em contratos de compra, venda e locação, desde a análise da documentação até a negociação de cláusulas.'],
  ['Família e sucessões', 'Atendemos famílias em processos de inventário, partilha e organização patrimonial.'],
  ['Cível', 'Representamos pessoas e empresas em negociações e disputas relacionadas a contratos e responsabilidade civil.']
]
</script>
<template>
  <main>
    <div class="top">
      <header><b>Almeida &amp; Prado</b><nav><a href="#areas">Áreas de atuação</a><a href="#escritorio">Escritório</a><a href="#contato">Atendimento</a></nav></header>
      <section>
        <small>ADVOCACIA</small>
        <h1>Decisões importantes merecem uma conversa cuidadosa.</h1>
        <p>Atendemos pessoas, famílias e empresas em questões que envolvem seus negócios e seu patrimônio.</p>
      </section>
    </div>
    <div id="areas">
      <h2>Áreas de atuação</h2>
      <div>
        <details v-for="[name,desc] in areas" :key="name" name="areas">
          <summary>{{ name }}</summary><p>{{ desc }}</p>
        </details>
      </div>
    </div>
    <section id="escritorio">
      <img src="/images/portfolio-escritorio.jpg" loading="lazy" alt="Interior do escritório">
      <div><small>O ESCRITÓRIO</small><h2>O mesmo advogado do início ao fim.</h2>
        <p>No Batel, em Curitiba, reunimos uma equipe que atende tanto quem administra uma empresa quanto quem precisa resolver uma questão familiar. Um profissional acompanha cada caso e mantém o cliente informado a cada etapa.</p>
        <a href="#contato">Marcar uma conversa →</a>
      </div>
    </section>
    <section class="people">
      <div><small>SÓCIA</small><h2>Helena Almeida</h2><p>Atua em direito de família e sucessões. Conduz reuniões familiares e acompanha inventários e acordos de partilha.</p></div>
      <div><small>SÓCIO</small><h2>Caio Prado</h2><p>Dedica-se à área empresarial e imobiliária, com foco na negociação de contratos e na resolução de conflitos entre sócios.</p></div>
    </section>
  </main>
</template>
<style scoped>
nav {display:flex;gap:22px;flex-wrap:wrap}
a:hover {text-decoration:underline}
#escritorio,.people {display:grid;grid-template-columns:1fr 1fr;gap:6vw;align-items:center;padding:6vw 0;border-top:1px solid #bac0bf}
#escritorio img {width:100%;aspect-ratio:1;object-fit:cover}
main section:not(.top section) small {color:#825c2e}
#escritorio h2,.people h2 {margin:16px 0}
#escritorio a {display:inline-block;margin-top:26px;border-bottom:1px solid}
@media(max-width:760px){#escritorio,.people{grid-template-columns:1fr;padding:40px 0}header{flex-wrap:wrap}nav{gap:12px}}
main {background:#f8f5ee;color:#142433}
.top {background:linear-gradient(90deg,#12212f 25%,#12212fef 48%,#12212f33 86%),url('/images/portfolio-advocacia.jpg') right 35%/70% auto no-repeat,#12212f;color:#fffaf1}
header,section,#areas {width:min(86%,1190px);margin:auto}
header {display:flex;align-items:center;justify-content:space-between;gap:15px;padding:28px 0;border-bottom:1px solid #ffffff55;font-size:14px}
b {font:clamp(20px,3vw,31px) Georgia;color:#fae4ba}
section {padding:clamp(70px,9vw,150px) 0}
small {color:#fae4ba;letter-spacing:.3em}
h1,h2,summary {font:normal clamp(38px,5vw,78px)/1.06 Georgia;letter-spacing:-.035em}
h1 {max-width:16ch;margin:24px 0}
p {max-width:44ch;line-height:1.8}
#areas {display:grid;grid-template-columns:2fr 3fr;gap:36px;padding:8vw 0 12vw}
h2 {font-size:clamp(36px,4vw,56px)}
details {border-top:1px solid #bac0bf;padding:22px 0}
summary {display:flex;justify-content:space-between;cursor:pointer;font-size:clamp(24px,2.4vw,36px)}
summary::after {content:'+'}
details[open] summary::after {content:'−'}
details p {margin-top:16px}
@media(max-width:760px){#areas{grid-template-columns:1fr}.top{background-size:cover,cover;background-position:center,65% center}.top section{text-shadow:0 1px 8px #12212f}.top{background-color:#12212f99;background-blend-mode:normal,multiply}header a{font-size:12px}}
</style>
