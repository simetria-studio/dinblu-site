<script setup>
import { ArrowRight, ArrowUpRight, Check, MessageCircle, TrendingUp } from '@lucide/vue'

</script>

<template>
  <section class="intro">
    <div class="wrap">
      <div class="copy">
        <NuxtLink to="/solucoes/dinblu-fit" class="announcement"><strong>Novo</strong> Conheça o DinbluFit <ArrowUpRight :size="16"/></NuxtLink>
        <h1>Seu negócio,<br><span>mais simples.</span></h1>
        <p>Sistemas de gestão, sites e aplicativos para organizar sua rotina, vender mais e crescer com a Dinblu.</p>
        <div class="actions">
          <NuxtLink to="/solucoes" class="action">Explorar soluções <ArrowRight :size="19"/></NuxtLink>
          <NuxtLink to="/contato" class="action secondary"><MessageCircle :size="19"/> Falar com a equipe</NuxtLink>
        </div>
      </div>
      <div class="visual" aria-hidden="true">
        <img src="/images/gestao.jpg" alt="" fetchpriority="high" width="1536" height="1024">
        <div class="sales">
          <div>Vendas do mês <span><TrendingUp :size="14"/> 18,6%</span></div>
          <b>R$ 32.480,00</b>
          <svg viewBox="0 0 190 48" fill="none">
            <defs>
              <linearGradient id="fillSales" x2="0" y2="1">
                <stop stop-color="#1472ff" stop-opacity=".28"/><stop offset="1" stop-color="#1472ff" stop-opacity="0"/>
              </linearGradient>
              <path id="salesLine" d="M2 42 C12 43 17 29 27 32 S40 39 52 30 S65 17 78 22 S92 31 108 20 S124 8 139 14 S160 19 184 4"/>
            </defs>
            <path d="M2 42 C12 43 17 29 27 32 S40 39 52 30 S65 17 78 22 S92 31 108 20 S124 8 139 14 S160 19 184 4 V48 H2 Z" fill="url(#fillSales)"/>
            <use href="#salesLine" stroke="#1269fb" stroke-width="3" stroke-linecap="round"/>
            <circle cx="184" cy="4" r="4" fill="#1269fb"/>
          </svg>
        </div>
        <div class="order"><i><Check :size="19" :stroke-width="3"/></i><div>Venda realizada<small>Pagamento confirmado</small></div></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {position:relative;overflow:hidden;background:#f5f9ff}
.copy {position:relative;z-index:1;padding:clamp(74px,6.7vw,112px) 0;width:50%}
.announcement,.announcement strong,.actions,.order,.order i,.sales div,.sales span {display:flex;align-items:center}
.announcement {width:fit-content;gap:9px;border:1px solid #cee1ff;color:#154da1;background:#e9f2ff;padding:5px 12px 5px 5px;border-radius:30px;font-size:14px;font-weight:650}
.announcement strong {border-radius:20px;background:var(--blue);color:white;padding:3px 11px;font-size:12px}
h1 {font-size:clamp(52px,5.55vw,80px);font-weight:800;line-height:1.08;letter-spacing:-.061em;margin:24px 0}
h1 span {color:var(--blue)}
.copy p {font-size:clamp(17px,1.4vw,20px);line-height:1.62;max-width:490px;color:#465870;text-wrap:pretty}
.actions {gap:14px;margin-top:34px}
.action {min-height:54px}
.secondary {background:white;border:1px solid #cdd9ea;color:var(--ink)}
.secondary:hover {background:#eaf2ff}
.visual {position:absolute;inset:0 0 0 39%;font-size:clamp(11px,1vw,15px)}
.visual img {width:100%;height:100%;object-fit:cover;object-position:55% 15%;mask-image:linear-gradient(90deg,transparent 0%,#0001 7%,black 39%)}
.sales,.order {position:absolute;background:#fffffff5;backdrop-filter:blur(10px);border-radius:1.15em;padding:1.2em 1.35em;box-shadow:0 14px 50px #122f6226;border:1px solid white;font-weight:700}
.sales {left:17%;top:32%;width:16em}
.sales div {justify-content:space-between;color:#52647b;font-size:.9em}
.sales span {color:#03855d;background:#def9ec;padding:.2em .5em;border-radius:20px;gap:4px}
.sales b {display:block;font-size:1.57em;letter-spacing:-.04em;margin:.2em 0 .35em}
.order {right:9%;bottom:12%;gap:.9em}
.order i {background:#10b880;border-radius:50%;width:2.3em;height:2.3em;color:white;justify-content:center;box-shadow:0 0 0 5px #defbef}
.order small {display:block;color:#617086;font-weight:500;margin-top:2px}
@media(min-width:1650px){.visual {left:calc(50% - 180px)}.visual img {object-position:30% 16%}.sales{left:170px}}
@media(max-width:1100px){.action{font-size:14px;padding:0 13px;gap:8px}.copy p{max-width:92%}}
@media(max-width:920px){
  .copy {width:100%;padding:46px 0 0}
  .visual {position:relative;inset:auto;margin:0 -7vw;height:clamp(300px,74vw,480px);font-size:clamp(10px,2.4vw,14px)}
  .visual img {mask-image:linear-gradient(transparent,black 24%);object-position:50% 10%}
  .sales {left:4%;top:36%;width:14.6em;padding:1em}
  .order {right:6%;bottom:8%}
  h1 {font-size:clamp(42px,12vw,68px);margin:20px 0}
  .actions {margin:24px 0 12px;gap:8px}
  .action {min-height:48px;font-size:clamp(12px,3.3vw,15px);padding:0 10px;gap:6px}
  .copy p {max-width:520px;font-size:16px}
}
@media(max-width:520px){.action{flex:1;padding:0 3px}.actions svg{width:15px}}
</style>
