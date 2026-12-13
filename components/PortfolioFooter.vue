<script setup>
import PortfolioBooking from './PortfolioBooking.vue'
defineProps({brand:Object})
</script>
<template>
  <section class="faq" id="duvidas">
    <h2>Perguntas frequentes</h2>
    <div>
      <details v-for="[q,a] in brand.faq" :key="q">
        <summary>{{ q }}</summary><p>{{ a }}</p>
      </details>
    </div>
  </section>
  <footer id="contato">
    <div class="contacts">
      <div><h2>{{ brand.name }}</h2><PortfolioBooking :brand="brand"/></div>
      <div><h3>Onde estamos</h3><address>{{ brand.address }}</address></div>
      <div><h3>Atendimento</h3><p>{{ brand.hours }}</p><p>{{ brand.email }}</p></div>
    </div>
    <div class="bottom"><small>Projeto de portfólio Dinblu · Empresa, preços e endereço fictícios</small><a href="#inicio">Voltar ao topo ↑</a></div>
  </footer>
</template>
<style scoped>
.faq,footer {padding:clamp(45px,6vw,110px) max(6vw,calc((100% - 1240px)/2));background:var(--paper);color:var(--brand)}
.faq,.contacts {display:grid;grid-template-columns:1fr 1.6fr;gap:5vw}
h2 {font:700 clamp(30px,3vw,54px)/1.08 var(--display);letter-spacing:-.045em;margin-bottom:20px}
details {border-top:1px solid color-mix(in srgb,currentColor 25%,transparent)}
summary {display:flex;justify-content:space-between;align-items:center;gap:22px;cursor:pointer;padding:18px 0;font-weight:700}
summary::after {content:'+';font-size:22px}
details[open] summary::after {content:'−'}
details p {padding-bottom:24px}
footer {background:var(--brand);color:white;padding-bottom:28px}
footer :deep(.book) {background:var(--paper);color:var(--brand)}
footer :deep(dialog .book) {background:var(--brand);color:white}
.contacts {grid-template-columns:1.2fr 1fr 1fr}
h3 {font-weight:750;margin-bottom:12px}
address,p {font-style:normal;line-height:1.7;max-width:62ch;overflow-wrap:anywhere}
.bottom {margin-top:48px;padding-top:24px;border-top:1px solid #ffffff44;display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;align-items:center}
.bottom a {font-size:14px;font-weight:650}
@media(max-width:760px){.faq,.contacts{grid-template-columns:1fr;gap:26px}}
</style>
