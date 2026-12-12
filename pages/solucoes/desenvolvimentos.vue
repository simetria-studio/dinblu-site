<script setup>
import { Workflow, DatabaseZap, PanelsTopLeft } from '@lucide/vue'

const examples = [
  [Workflow, 'Aprovações com responsáveis', 'Um pedido de compra segue para o gestor certo conforme o valor. Quem solicitou acompanha a decisão e pode consultar o histórico.'],
  [DatabaseZap, 'Dados que circulam entre setores', 'Quando o comercial fecha uma venda, os dados do pedido seguem para o estoque e o financeiro sem que outra pessoa precise digitá-los de novo.'],
  [PanelsTopLeft, 'Um portal para o cliente', 'O cliente envia documentos, acompanha solicitações e consulta respostas em uma área privada. A equipe recebe tudo junto do atendimento correspondente.']
]
</script>

<template>
  <ServicePage
    service="Sistemas sob medida"
    label="Desenvolvimento de sistemas sob medida"
    title="Menos retrabalho"
    accent="entre as equipes."
    intro="Quando um pedido passa por três planilhas e um grupo de mensagens, fica difícil saber quem precisa agir. Criamos sistemas que conectam as etapas e mostram o que está pendente."
    action="Conversar sobre meu sistema"
    heading="Onde sua operação perde tempo?"
    :examples="examples"
    question="Qual tarefa você gostaria de simplificar primeiro?"
    prompt="Conte como o trabalho começa, por quais pessoas ele passa e onde costuma parar. Esse é o ponto de partida para desenharmos o sistema."
  >
    <section class="block-space">
      <h2>Como desenhamos a primeira versão</h2>
      <p>Escolhemos um processo com sua equipe e acompanhamos um caso real do início ao fim. A partir dele, definimos quem pode ver, editar e aprovar cada etapa.</p>
      <p>Antes de desenvolver, apresentamos as telas para quem vai usá-las. Assim, a equipe pode apontar exceções, ajustar as regras e decidir quais integrações são essenciais na primeira entrega.</p>
    </section>
  </ServicePage>
</template>

<style scoped>
.block-space p {max-width:74ch}
</style>
