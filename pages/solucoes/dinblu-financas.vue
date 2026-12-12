<script setup>
import { ArrowRight, ArrowUpRight, ChartNoAxesColumn, ChevronLeft, Sparkles } from '@lucide/vue'

const register = 'https://app.dinblu.com.br/register'
const login = 'https://app.dinblu.com.br/login'
useSeoMeta({
  title: 'Dinblu Finanças | Controle de gastos e planejamento pessoal',
  description: 'Veja o saldo de hoje e o que pode sobrar no fim do mês. Organize contas, faturas e metas e projete os próximos 12 meses com o Dinblu Finanças.'
})
</script>

<template>
  <main class="inside finance">
    <section class="opening">
      <div class="wrap split">
        <div>
          <NuxtLink class="backlink" to="/solucoes"><ChevronLeft :size="16"/> Todas as soluções</NuxtLink>
          <div class="eyebrow"><ChartNoAxesColumn :size="22"/> Dinblu Finanças</div>
          <h1>Quanto vai sobrar <span>no fim do mês?</span></h1>
          <p>O saldo de hoje ainda inclui o dinheiro das contas que vão vencer. Veja o que já entrou, o que falta pagar e quanto deve sobrar depois da última fatura.</p>
          <div class="choices">
            <a :href="register" class="action">Criar minha conta <ArrowRight :size="18"/></a>
            <a href="#demonstracao" class="outline-link">Explorar a demonstração</a>
          </div>
          <div class="login">Já tem conta? <a :href="login">Entrar no Dinblu <ArrowUpRight :size="15"/></a></div>
        </div>
        <FinanceOverview/>
      </div>
    </section>
    <FinanceTour/>
    <div class="wrap">
      <section class="assistant">
        <div>
          <div class="eyebrow"><Sparkles :size="20"/> Assistente Dinblu</div>
          <h2>Entenda o que mudou nas suas contas</h2>
          <p>Veja quais categorias passaram do limite e tire dúvidas sobre os lançamentos pelo chat. O assistente consulta seus registros em modo de leitura, sem alterar os valores.</p>
        </div>
        <div class="chat">
          <div>Quanto ainda posso gastar com alimentação?</div>
          <div><b>Assistente Dinblu</b>Você já usou R$ 320 dos R$ 400 planejados para março. Restam <strong>R$ 80</strong> nessa categoria.</div>
          <small>Conversa ilustrativa com dados fictícios</small>
        </div>
      </section>
      <section class="finish">
        <h2>Comece pelas contas deste mês</h2>
        <p>Cadastre seu saldo e os próximos vencimentos para ver a primeira projeção.</p>
        <div class="choices">
          <a :href="register" class="action">Criar minha conta <ArrowRight :size="18"/></a>
          <a :href="login" class="outline-link">Acessar pelo navegador</a>
          <a class="outline-link" href="https://play.google.com/store/apps/details?id=com.dinblu">Baixar no Android <ArrowUpRight :size="16"/></a>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.opening {background:radial-gradient(ellipse at 85% 70%,#d0e5ff,transparent 55%),#f5f9ff;overflow:hidden}
.opening .split {grid-template-columns:minmax(0, .87fr) minmax(0,1.13fr);gap:5%;padding-block:clamp(56px,5.6vw,92px)}
.opening h1 {font-size:clamp(44px,4.05vw,60px);letter-spacing:-.057em;line-height:1.09}
.opening h1 span {display:block}
.opening p {max-width:47ch}
.login {margin-top:20px;font-size:14px;color:#4a617c}
.login a {color:#004bad;display:inline-flex;align-items:center;gap:3px;font-weight:700}
.assistant {display:grid;grid-template-columns:1fr 1fr;gap:8%;align-items:center;background:linear-gradient(115deg,#003b91,#0757cc);padding:5%;border-radius:24px;color:white}
.assistant .eyebrow,.assistant p {color:#e1edff}
.chat {font-size:15px;line-height:1.65}
.chat div {border-radius:16px 16px 16px 3px;background:white;color:var(--ink);padding:16px 20px;margin:0 10% 12px 0}
.chat div:first-child {border-radius:16px 16px 3px 16px;background:#ffffff24;color:white;margin:0 0 15px auto;width:fit-content;max-width:95%}
.chat b {display:block;color:#004bad;margin-bottom:5px}
.chat small {color:#d8e8ff}
.finish {text-align:center;padding:80px 0}
.finish .choices {justify-content:center}
@media(max-width:1150px){
 .opening .split {grid-template-columns:1fr;gap:42px;max-width:720px}
 .opening p {max-width:60ch}
}
@media(max-width:800px){
 .assistant {grid-template-columns:1fr;gap:26px;padding:28px 22px}
 .opening h1 {font-size:clamp(34px,10vw,50px)}
 .opening .split {padding:38px 0 54px}
 .finish {padding:48px 0}
}
</style>
