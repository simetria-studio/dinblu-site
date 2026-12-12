<script setup>
import { Globe, ShoppingBag, PanelsTopLeft, ArrowUpRight } from '@lucide/vue'

const examples = [
  [Globe, 'Apresentar seus serviços', 'Quem chega por indicação quer ver trabalhos anteriores, entender como você atende e saber como pedir um orçamento. Um site institucional reúne essas respostas.'],
  [PanelsTopLeft, 'Receber contatos de uma campanha', 'Uma página dedicada a uma oferta continua a conversa do anúncio. Ela explica as condições, responde às dúvidas e leva o visitante ao formulário.'],
  [ShoppingBag, 'Receber pedidos pelo site', 'Com um catálogo digital, o cliente compara opções, consulta os detalhes e envia o pedido com os itens que escolheu.']
]
</script>

<template>
  <ServicePage
    service="Sites"
    label="Desenvolvimento de sites"
    title="Da primeira visita"
    accent="ao primeiro contato."
    intro="Criamos sites que explicam o que sua empresa faz, mostram seu trabalho e facilitam o próximo passo do cliente, seja pedir um orçamento ou fazer uma compra."
    action="Planejar meu site"
    heading="O que você quer que o visitante faça?"
    :examples="examples"
    question="O que seus clientes perguntam antes de comprar?"
    prompt="Traga as dúvidas que mais aparecem no atendimento. Elas ajudam a definir as páginas, os textos e os caminhos de contato do seu site."
  >
    <section class="block-space">
      <h2>Dois negócios, dois jeitos de navegar</h2>
      <p>Explore os serviços de um escritório contábil ou monte uma pizza escolhendo tamanho e sabores. Os dois sites são demonstrações interativas.</p>
      <div class="choices">
        <NuxtLink class="outline-link" to="/portifolio/contabilidade">Explorar o escritório contábil <ArrowUpRight :size="16"/></NuxtLink>
        <NuxtLink class="outline-link" to="/portifolio/pizzaria">Abrir a pizzaria <ArrowUpRight :size="16"/></NuxtLink>
      </div>
    </section>
  </ServicePage>
</template>

<style scoped>
.choices a {color:var(--blue)}
section p {max-width:68ch}
</style>
