<script setup>
import { ReceiptText, ChartNoAxesColumn, PieChart, Target, ArrowRight } from '@lucide/vue'

const tabs = [
  [ReceiptText,'Lançamentos','O que ainda falta pagar?', 'Importe um arquivo ou registre as movimentações manualmente. Filtre por situação, conta ou cartão para encontrar uma cobrança e conferir o vencimento.'],
  [ChartNoAxesColumn,'Projeção','Como ficam os próximos 12 meses?', 'O Dinblu usa os lançamentos e as recorrências previstas para projetar o saldo. Na visão avançada, compare as receitas e despesas de cada categoria mês a mês.'],
  [PieChart,'Orçamentos','Quanto ainda cabe no orçamento?', 'Defina um limite por categoria e acompanhe quanto já usou. Os avisos mostram quando uma despesa se aproxima do limite ou passa dele.'],
  [Target,'Metas','Quanto falta para chegar lá?', 'Escolha um valor e, se quiser, uma data. Vincule uma conta para acompanhar o saldo ou atualize o progresso manualmente.']
]
const active = ref(0)
const filter = ref('Todos')
const entries = [
  ['05/03','Salário',4800,'Pago'],['08/03','Aluguel',-1600,'Pago'],
  ['12/03','Supermercado',-320,'Pago'],['18/03','Projeto extra',600,'Pendente'],
  ['20/03','Fatura do cartão',-840,'Pendente'],['25/03','Condomínio',-440,'Pendente']
]
const visibleEntries = computed(()=>entries.filter(item=>filter.value==='Todos'||item[3]===filter.value))
const months = ['Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez','Jan','Fev']
const month = ref(11)
const balances = months.map((_, i) => 1000 + 2200 * (i + 1))
const categories = [['Moradia',1600,2200],['Alimentação',320,400],['Transporte',210,200]]
const saved = ref(3600)
const currency = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})
const money = value => currency.format(value)
</script>

<template>
  <section id="demonstracao" class="tour wrap">
    <h2>Explore o Dinblu Finanças</h2>
    <div class="tabs" role="group" aria-label="Seções da demonstração">
      <button v-for="([icon,name],i) in tabs" :key="name" :aria-pressed="active===i" @click="active=i">
        <component :is="icon" :size="18"/>{{ name }}
      </button>
    </div>
    <div class="example">
      <div class="copy">
        <h3>{{ tabs[active][2] }}</h3>
        <p>{{ tabs[active][3] }}</p>
        <button class="next" @click="active=(active+1)%tabs.length">Ver {{ tabs[(active+1)%tabs.length][1].toLowerCase() }} <ArrowRight :size="17"/></button>
      </div>
      <div class="panel">
        <small>Simulação com dados fictícios</small>
        <template v-if="active===0">
          <h4>Lançamentos de março</h4>
          <div class="filters">
            <button v-for="f in ['Todos','Pendente','Pago']" :key="f" :aria-pressed="filter===f" @click="filter=f">{{ f }}</button>
          </div>
          <div v-for="[date,name,value,state] in visibleEntries" :key="name" class="line entry">
            <span>{{ date }}</span><b>{{ name }}</b><span>{{ state }}</span>
            <strong :class="value>0?'green':'red'">{{ money(value) }}</strong>
          </div>
        </template>
        <template v-else-if="active===1">
          <h4>Saldo projetado · {{ months[month] }}</h4>
          <strong class="amount">{{ money(balances[month]) }}</strong>
          <div class="chart">
            <button v-for="(name,i) in months" :key="name" :aria-pressed="i===month" :aria-label="name+' '+money(balances[i])" @click="month=i">
              <span class="track"><i :style="{height:balances[i]/balances[balances.length-1]*100+'%'}"/></span>{{ name }}
            </button>
          </div>
          <p>Selecione um mês. O exemplo parte de R$ 1.000 e considera R$ 5.400 de receitas e R$ 3.200 de despesas por mês.</p>
        </template>
        <template v-else-if="active===2">
          <h4>Orçamentos de março</h4>
          <div v-for="[name,used,limit] in categories" :key="name" class="budget">
            <div class="line"><b>{{ name }}</b>{{ money(used) }} de {{ money(limit) }}</div>
            <progress :value="used" :max="limit" :class="{over:used>limit}"/>
            <span :class="{red:used>limit}">{{ used>limit ? money(used-limit)+' acima do limite' : 'Restam '+money(limit-used) }}</span>
          </div>
        </template>
        <template v-else>
          <h4>Meta de viagem</h4>
          <div class="line"><strong class="amount">{{ money(saved) }}</strong><b>{{ Math.round(saved/60) }}%</b></div>
          <progress :value="saved" max="6000"/>
          <div class="line"><span>Objetivo de R$ 6.000</span><b>{{ saved===6000?'Meta atingida!':'Faltam '+money(6000-saved) }}</b></div>
          <label>Simule quanto já guardou
            <input v-model.number="saved" type="range" min="0" max="6000" step="100" :aria-valuetext="money(saved)">
          </label>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tour {padding-block:76px;scroll-margin-top:56px}
.tabs,.filters,.line,button {display:flex;align-items:center;gap:10px}
button {cursor:pointer;font-weight:700}
.tabs {margin:26px 0}
.tabs button,.filters button {background:white;color:#374d68;border:1px solid #d7e2f1;padding:12px 18px;border-radius:10px;font-size:15px;justify-content:center}
button:hover {color:var(--blue);border-color:var(--blue)}
button[aria-pressed=true]:not(.chart button) {color:white;background:#004bad;border-color:#004bad}
.example {display:grid;grid-template-columns: .8fr 1.2fr;gap:7%;align-items:center;padding:4%;background:#f0f6ff;border-radius:24px}
.copy h3 {font-size:clamp(26px,2.35vw,36px);margin:0}
.next {color:#064fb6;margin-top:22px;font-size:15px}
.panel {min-height:345px;padding:24px;background:white;border-radius:16px;border:1px solid #dce6f4;box-shadow:0 8px 20px #17385809;font-size:14px;font-variant-numeric:tabular-nums}
.panel small {color:#516986;font-weight:600}
h4 {font-size:20px;font-weight:750;letter-spacing:-.03em;margin:4px 0 14px}
.filters {margin-bottom:9px}
.filters button {padding:5px 10px;font-size:12px;border-radius:7px}
.line {justify-content:space-between}
.entry {padding:8px 0;border-top:1px solid #eaf0f9;font-size:13px}
.entry b {flex:1}
.entry strong {width:95px;text-align:right}
span {color:#566883;font-size:12px}
.green {color:#008457}
.red {color:#c92d4a}
.amount {color:#004bad;font-size:28px}
.chart {height:146px;display:flex;gap:5px;padding-top:18px}
.chart button {flex:1;flex-direction:column;gap:6px;justify-content:flex-end;font-size:11px}
.chart .track {width:84%;flex:1;min-height:0;display:flex;align-items:flex-end}
.chart i {width:100%;border-radius:5px 5px 0 0;background:#bfd8ff}
.chart button[aria-pressed=true] i,.chart button:hover i {background:#0056ce}
.panel p {font-size:13px;line-height:1.5}
.budget {margin-top:18px}
progress,input {display:block;width:100%;height:9px;margin:7px 0;accent-color:#0059d5}
progress.over {accent-color:#d3264b}
label {display:block;margin-top:48px;font-weight:700}
input {cursor:pointer;height:24px}
@media(max-width:900px){
 .example {grid-template-columns:1fr;gap:24px}
 .tabs {display:grid;grid-template-columns:1fr 1fr}
 .tour {padding-block:48px}
}
@media(max-width:600px){
 .example {padding:22px 12px}
 .copy {padding:0 6px}
 .tabs button {font-size:13px;gap:5px;padding:12px 2px}
 .panel {min-width:0;padding:14px;font-size:12px}
 .entry {display:grid;grid-template-columns:auto 1fr auto;gap:3px 8px;font-size:12px}
 .entry span:nth-child(3) {grid-column:2;font-size:11px}
 .entry strong {grid-column:3;grid-row:1/3;width:auto}
 .chart {gap:1px}
 .chart button {font-size:9px;min-width:0}
 .filters {gap:4px}
 .filters button {padding-inline:7px}
}
</style>
