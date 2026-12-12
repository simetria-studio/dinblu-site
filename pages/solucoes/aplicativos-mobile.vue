<script setup>
import { ShoppingBag, CalendarCheck, ClipboardCheck, ArrowRight } from '@lucide/vue'

const examples = [
  [CalendarCheck, 'Reservar uma aula', 'O aluno escolhe a turma, confere as vagas e reserva o horário. Se os planos mudarem, ele pode remarcar pelo app.'],
  [ShoppingBag, 'Repetir uma compra', 'O cliente abre o último pedido, ajusta as quantidades e escolhe como receber. Depois, acompanha a entrega.'],
  [ClipboardCheck, 'Concluir uma visita técnica', 'Em campo, o técnico consulta a ordem de serviço, anexa fotos e registra a conclusão para a equipe do escritório.']
]
</script>

<template>
  <ServicePage
    service="Aplicativos"
    label="Aplicativos para Android e iOS"
    title="Um app que dá"
    accent="motivos para voltar."
    intro="Qual tarefa seu cliente repete toda semana? Criamos aplicativos para que ele possa refazer um pedido, reservar um horário ou acompanhar um serviço em poucos toques."
    action="Conversar sobre meu app"
    heading="O que seu app pode resolver?"
    :examples="examples"
    question="Qual seria a primeira função do seu app?"
    prompt="Conte quem vai usar o aplicativo e o que essa pessoa precisa fazer. A gente ajuda a definir o que entra na primeira versão."
  >
    <template #visual><AppBookingDemo/></template>
    <section class="block-space project">
      <div>
        <div class="eyebrow">Projeto da Dinblu</div>
        <h2>Dinblu Finanças</h2>
        <p>O Dinblu Finanças reúne contas e faturas, compara os gastos com o orçamento e projeta o saldo dos próximos 12 meses. Explore a demonstração com dados fictícios.</p>
        <NuxtLink to="/solucoes/dinblu-financas">Conhecer o aplicativo <ArrowRight :size="17"/></NuxtLink>
      </div>
      <FinanceOverview/>
    </section>
    <section class="block-space">
      <h2>Da primeira tela à publicação</h2>
      <p>Começamos desenhando a tarefa principal. Você testa o caminho em um protótipo antes do desenvolvimento. Depois, conectamos o app aos sistemas da empresa, testamos nos dispositivos e preparamos a publicação na App Store e no Google Play.</p>
    </section>
  </ServicePage>
</template>

<style scoped>
.project {display:grid;grid-template-columns:0.8fr 1.2fr;gap:5%;align-items:center;background:#f5f4ff;border-radius:24px;padding:4%}
.project a {display:inline-flex;align-items:center;gap:10px;color:#5632b6;font-weight:700;margin-top:22px}
.project {overflow:hidden;padding-bottom:6%}
section p {max-width:78ch}
@media(max-width:1050px){.project {grid-template-columns:1fr;padding:24px 18px 38px;gap:28px}}
</style>
