<script setup>
import { ArrowRight, ArrowUpRight } from '@lucide/vue'

useSeoMeta({
  title: 'Sobre nós | Dinblu',
  description: 'Conheça a história da Dinblu, do primeiro aplicativo de finanças pessoais em 2021 à gestão empresarial e ao lançamento do DinbluFit em 2026.'
})

const milestones = [
  {
    year: '2021', title: 'O primeiro aplicativo',
    text: 'A Dinblu nasceu com um aplicativo para registrar despesas e entender para onde ia o dinheiro do mês.',
    product: 'Dinblu Finanças', to: '/solucoes/dinblu-financas'
  },
  {
    year: '2024', title: 'Chegamos às empresas',
    text: 'Passamos a atender também quem administra um negócio, reunindo vendas, estoque, notas fiscais e financeiro em um só sistema.',
    product: 'Dinblu Web', to: '/solucoes/dinblu-web'
  },
  {
    year: '2026', title: 'Nasce o DinbluFit',
    text: 'Criamos o DinbluFit para academias e escolas de artes marciais. A equipe acompanha turmas, presenças, mensalidades e exames de faixa.',
    product: 'DinbluFit', to: '/solucoes/dinblu-fit'
  }
]
</script>

<template>
  <main class="inside">
    <section class="wash">
      <div class="wrap split">
        <div>
          <div class="eyebrow">Sobre a Dinblu</div>
          <h1>Das finanças pessoais à <span>gestão de negócios.</span></h1>
          <p>Em 2021, criamos a Dinblu para ajudar as pessoas a responder à pergunta “Para onde vai o dinheiro do mês?”</p>
          <p>Hoje, nossos sistemas também ajudam lojistas a repor o estoque, restaurantes a organizar pedidos e professores a acompanhar a evolução dos alunos.</p>
          <div class="choices">
            <NuxtLink to="/solucoes" class="action">Conhecer as soluções <ArrowRight :size="18"/></NuxtLink>
          </div>
        </div>
        <SegmentPhoto :tile="8"/>
      </div>
    </section>
    <div class="wrap">
      <section class="block-space" aria-labelledby="historia">
        <h2 id="historia">Nossa história</h2>
        <ol class="timeline">
          <li v-for="step in milestones" :key="step.year" :class="{ fit: step.product === 'DinbluFit' }">
            <time :datetime="step.year">{{ step.year }}</time>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
            <NuxtLink :to="step.to">Conheça o {{ step.product }} <ArrowUpRight :size="17" aria-hidden="true"/></NuxtLink>
          </li>
        </ol>
      </section>
      <section class="banner">
        <div>
          <h2>Tem um projeto em mente?</h2>
          <p>Também desenvolvemos sites, aplicativos e sistemas sob medida para sua empresa.</p>
        </div>
        <NuxtLink to="/contato" class="action">Falar com a equipe <ArrowRight :size="18"/></NuxtLink>
      </section>
    </div>
  </main>
</template>

<style scoped>
.timeline {display:grid;grid-template-columns:repeat(3,1fr);margin-top:36px;list-style:none;padding:0}
.timeline li {position:relative;display:flex;flex-direction:column;align-items:flex-start;padding:28px 32px 0 0;--accent:var(--blue)}
.timeline .fit {--accent:#007855;padding-right:0}
.timeline li::before {content:'';position:absolute;inset:0 0 auto;height:2px;background:#cee0fc}
.timeline li::after {content:'';position:absolute;top:-6px;left:0;width:14px;height:14px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 5px white}
time {color:var(--accent);font-size:36px;font-weight:800;letter-spacing:-.05em;line-height:1.1}
.timeline h3 {margin-top:12px}
.timeline p {margin-bottom:18px}
.timeline a {display:inline-flex;align-items:center;gap:5px;margin-top:auto;color:var(--accent);font-size:15px;font-weight:700}
.timeline a:hover {text-decoration:underline;text-underline-offset:4px}
@media(max-width:900px){
  .timeline {grid-template-columns:1fr;margin-left:8px}
  .timeline li {padding:0 0 34px 28px}
  .timeline li::before {inset:12px auto -12px 0;width:2px;height:auto}
  .timeline li::after {top:9px;left:-6px}
  .timeline .fit {padding-bottom:0}
  .timeline .fit::before {display:none}
  time {font-size:30px}
}
</style>
