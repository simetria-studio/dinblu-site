<script setup>
import { Eye, EyeOff, House, ShoppingCart, Landmark, Sparkles } from '@lucide/vue'

const hidden = ref(false)
const entries = [
  [ShoppingCart, 'Supermercado', 'Alimentação · 12/03', '− R$ 320,00'],
  [House, 'Aluguel', 'Moradia · 08/03', '− R$ 1.600,00'],
  [Landmark, 'Salário', 'Receita · 05/03', '+ R$ 4.800,00']
]
const totals = [
  ['Saldo em contas','R$ 3.880','R$ 3.200'],
  ['Receitas','R$ 4.800','R$ 5.400'],
  ['Despesas','R$ 1.920','R$ 3.200'],
  ['Resultado','R$ 2.880','R$ 2.200']
]
const show = value => hidden.value ? '•••••' : value
</script>

<template>
  <div class="preview">
    <div class="window">
      <div class="bar"><b>D</b> dinblu <span>Visão geral</span><small>Dados fictícios</small></div>
      <div class="dashboard">
        <div class="welcome">
          <div><strong>Olá, Marina.</strong><small>Março · Visão geral do mês</small></div>
          <button @click="hidden=!hidden">
            <component :is="hidden ? EyeOff : Eye" :size="14"/>
            {{ hidden ? 'Mostrar' : 'Ocultar' }} valores
          </button>
        </div>
        <div class="totals">
          <div v-for="[label,current,expected] in totals" :key="label" class="box">
            {{ label }}<b>{{ show(current) }}</b>
            <small>Fim do mês</small><strong>{{ show(expected) }}</strong>
          </div>
        </div>
        <div class="lower">
          <div class="box">
            <strong>Últimos lançamentos</strong>
            <div class="entry" v-for="[icon,name,category,amount] in entries" :key="name">
              <component :is="icon" :size="16"/>
              <div>{{ name }}<small>{{ category }}</small></div>
              <b>{{ show(amount) }}</b>
            </div>
          </div>
          <div class="box side">
            <strong>Próxima fatura</strong>
            <small>Cartão · Vence em 20/03</small>
            <b>{{ show('R$ 840,00') }}</b>
            <div class="hint"><Sparkles :size="16"/> Assistente Dinblu</div>
            <small>{{ hidden ? 'Valores ocultos' : 'Você usou 80% do orçamento de alimentação.' }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preview {position:relative;isolation:isolate}
.preview::before {content:'';position:absolute;z-index:-1;inset:6% -4% -5% 7%;background:linear-gradient(130deg,#81bdff,#075ad5);border-radius:24px;transform:rotate(3deg)}
.window {border-radius:19px;background:#f6f9fc;box-shadow:0 26px 60px #0b3b8526,0 2px 10px #14336b0e;overflow:hidden;border:1px solid #d6e4f4;font-size:clamp(11px,.88vw,13px);font-weight:600;color:#0a2146}
.bar,.welcome,button,.entry,.hint {display:flex;align-items:center;gap:.7em}
.bar {background:white;color:#0048ac;padding:1em 1.6em;font-size:1.1em;border-bottom:1px solid #e0e8f4}
.bar b {background:#0048ac;color:white;border-radius:7px;padding:.24em .62em}
.bar span {margin-left:2em;font-size:.9em}
.bar small,.entry b,button {margin-left:auto}
.dashboard {padding:1.6em}
.welcome strong {font-size:1.65em;letter-spacing:-.04em}
small {display:block;font-size:.9em;font-weight:500;color:#576e8a}
button {background:white;border:1px solid #d6e2ee;border-radius:8px;padding:.65em .8em;cursor:pointer}
button:hover {border-color:#125fc9}
.totals,.lower {display:grid;grid-template-columns:repeat(4,1fr);gap:.8em;margin-top:1.3em}
.box {border:1px solid #e0e8f3;background:white;border-radius:12px;padding:1.15em;box-shadow:0 2px 3px #2837530b}
.totals .box {padding:1em .8em;font-size:.94em}
.totals b,.side b {display:block;font-size:1.42em;letter-spacing:-.04em;margin:.35em 0}
.totals small {border-top:1px solid #879fb53b;padding-top:.6em;margin-top:.8em;color:inherit;font-weight:450}
.totals .box:nth-child(2) b {color:#008461}
.totals .box:nth-child(3) b,.side b {color:#d52b50}
.totals .box:last-child {background:#004bad;color:white}
.lower {grid-template-columns:1.65fr 1fr}
.entry {border-top:1px solid #edf1f8;margin-top:.65em;padding-top:.65em;font-size:.94em}
.entry svg,.hint {color:#004bad}
.entry b {white-space:nowrap}
.hint {border-top:1px solid #e0e8f4;padding-top:1em;margin:1em 0 .5em}
@media(max-width:1100px){.dashboard{padding:1em}.totals,.lower{gap:.5em}.lower .box{padding:.8em}}
@media(max-width:600px){
 .totals{grid-template-columns:1fr 1fr}.lower{grid-template-columns:1fr}
 .bar span,.side{display:none}.preview::before{right:-2%;bottom:-2%;transform:rotate(1.6deg)}
 .totals .box{font-size:11px}.entry{font-size:11px}
}
</style>
