<script setup>
import PortfolioBooking from '~/components/PortfolioBooking.vue'
import { brands } from '~/data/portfolio'
const brand = brands.pizzaria
definePageMeta({ layout:'blank' })
useSeoMeta({title:'Monte sua pizza | Portfólio Dinblu',robots:'noindex'})

const sizes = [
  { id: 1, name: 'Pequena', slices: 4, price: '35,00' },
  { id: 2, name: 'Média', slices: 6, price: '45,00' },
  { id: 3, name: 'Grande', slices: 8, price: '55,00' }
];

const selectedSize = ref(sizes[1]);
const maxFlavors = ref(1);
const selectedFlavors = ref([]);

const availableFlavors = [
  { id: 1, name: 'Margherita', ingredients: 'Mussarela, tomate, manjericão', color: '#ef4444' },
  { id: 2, name: 'Calabresa', ingredients: 'Calabresa, cebola, azeitona', color: '#f97316' },
  { id: 3, name: 'Portuguesa', ingredients: 'Presunto, ovo, cebola', color: '#eab308' },
  { id: 4, name: 'Quatro Queijos', ingredients: 'Mussarela, gorgonzola, parmesão, catupiry', color: '#84cc16' },
  { id: 5, name: 'Frango Catupiry', ingredients: 'Frango, catupiry, milho', color: '#22c55e' },
  { id: 6, name: 'Pepperoni', ingredients: 'Pepperoni, mussarela', color: '#10b981' },
  { id: 7, name: 'Vegetariana', ingredients: 'Tomate, pimentão, cebola, champignon', color: '#14b8a6' },
  { id: 8, name: 'Bacon', ingredients: 'Bacon, mussarela, cebola', color: '#06b6d4' },
  { id: 9, name: 'Atum', ingredients: 'Atum, cebola, azeitona', color: '#0ea5e9' },
  { id: 10, name: 'Napolitana', ingredients: 'Mussarela, tomate, parmesão', color: '#3b82f6' },
  { id: 11, name: 'Strogonoff', ingredients: 'Strogonoff de carne, batata palha', color: '#6366f1' },
  { id: 12, name: 'Chocolate', ingredients: 'Chocolate ao leite, granulado', color: '#8b5cf6' }
];


const canSelectMore = computed(() => selectedFlavors.value.length < maxFlavors.value);

const totalPrice = computed(() => {
  const basePrice = parseFloat(selectedSize.value.price.replace(',', '.'));
  const flavorPrice = selectedFlavors.value.length > 1 ? 5 * (selectedFlavors.value.length - 1) : 0;
  return (basePrice + flavorPrice).toFixed(2).replace('.', ',');
});

function selectSize(size) {
  selectedSize.value = size;

  // Ajustar max sabores baseado no tamanho
  const maxForSize = size.id === 1 ? 2 : 4; // Pequena: max 2, Média/Grande: max 4
  if (maxFlavors.value > maxForSize) {
    maxFlavors.value = maxForSize;
  }

  // Remover sabores extras se necessário
  if (selectedFlavors.value.length > maxFlavors.value) {
    selectedFlavors.value = selectedFlavors.value.slice(0, maxFlavors.value);
  }
}

function setMaxFlavors(count) {
  const maxForSize = selectedSize.value.id === 1 ? 2 : 4;
  if (count > maxForSize) return; // Não permite selecionar mais que o permitido

  maxFlavors.value = count;
  if (selectedFlavors.value.length > count) {
    selectedFlavors.value = selectedFlavors.value.slice(0, count);
  }
}

function isFlavorSelected(flavorId) {
  return selectedFlavors.value.some(f => f.id === flavorId);
}

function toggleFlavor(flavor) {
  const index = selectedFlavors.value.findIndex(f => f.id === flavor.id);

  if (index > -1) {
    selectedFlavors.value.splice(index, 1);
  } else if (canSelectMore.value) {
    selectedFlavors.value.push(flavor);
  }
}

const initial = Number(useRoute().query.sabor)
const favorite = availableFlavors.find(f => f.id === initial)
if (favorite) toggleFlavor(favorite)
const cart = ref([])
const total = computed(() => cart.value.reduce((sum,item) => sum + item.price,0).toFixed(2).replace('.',','))
const delivery = ref(false)
const summary = computed(()=>cart.value.map(p=>p.name).join('\n') + '\nTotal com taxas: ' + (cart.value.reduce((sum,p)=>sum+p.price,0)+(delivery.value?8:0)).toLocaleString('pt-BR',{currency:'BRL',style:'currency'}))
function addPizza() {
  cart.value.push({
    name:selectedSize.value.name + ' · ' + selectedFlavors.value.map(f=>f.name).join(' / '),
    price:Number(totalPrice.value.replace(',','.'))
  })
  selectedFlavors.value = []
}
</script>

<template>
  <main>
    <div class="wrap">
      <NuxtLink to="/portifolio/pizzaria">← Forno da Vila</NuxtLink>
      <h1>Monte sua pizza</h1>
      <div class="builder">
        <div>
          <h2>1. Tamanho</h2>
          <div class="options">
            <button v-for="size in sizes" :key="size.id" :aria-pressed="size.id===selectedSize.id" @click="selectSize(size)">
              {{ size.name }}<small>{{ size.slices }} fatias · R$ {{ size.price }}</small>
            </button>
          </div>
          <h2>2. Quantos sabores?</h2>
          <p>Cada sabor adicional custa R$ 5,00.</p>
          <div class="options">
            <button v-for="n in (selectedSize.id===1 ? 2 : 4)" :key="n" :aria-pressed="maxFlavors===n" @click="setMaxFlavors(n)">{{ n }}</button>
          </div>
          <h2>3. Sabores ({{ selectedFlavors.length }}/{{ maxFlavors }})</h2>
          <div class="options flavors">
            <button v-for="f in availableFlavors" :key="f.id" :aria-pressed="isFlavorSelected(f.id)" :disabled="!canSelectMore && !isFlavorSelected(f.id)" @click="toggleFlavor(f)">
              {{ f.name }}<small>{{ f.ingredients }}</small>
            </button>
          </div>
        </div>
        <aside aria-live="polite">
          <PizzaPreview :flavors="selectedFlavors" :slices="selectedSize.slices"/>
          <p>{{ selectedFlavors.map(f=>f.name).join(' / ') || 'Selecione os sabores' }}</p>
          <button class="add" :disabled="selectedFlavors.length !== maxFlavors" @click="addPizza">Adicionar · R$ {{ totalPrice }}</button>
          <h2>Carrinho · R$ {{ total }}</h2>
          <div v-for="(pizza,i) in cart" :key="i" class="row">
            {{ pizza.name }} <button @click="cart.splice(i,1)">Remover</button>
          </div>
          <div v-if="cart.length" class="checkout">
            <label><input v-model="delivery" type="checkbox"> Entrega no bairro (+ R$ 8,00)</label>
            <PortfolioBooking :brand="brand" label="Finalizar pedido" :order="summary" :choices="delivery ? ['Santa Felicidade','São Braz','Cascatinha'] : ['Retirada no balcão']" :times="['18h30','19h30','20h30','21h30']"/>
          </div>
          <small>Simulação de pedido. Nenhuma cobrança será feita.</small>
        </aside>
      </div>
    </div>
  </main>
</template>

<style scoped>
.checkout {display:grid;gap:12px;margin:18px 0}
main {background:#fff6e8;min-height:100vh;padding:40px 0 80px}
.wrap {color:#7c2b1b}
h1,h2 {font:bold clamp(42px,5vw,74px)/1 Georgia,serif;margin:24px 0}
h2 {font-size:26px;margin-bottom:14px}
.builder {display:grid;grid-template-columns:1.6fr 1fr;gap:6%;align-items:start}
.options {display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px;margin-top:14px}
.flavors {grid-auto-flow:row;grid-template-columns:1fr 1fr}
button {cursor:pointer;background:white;border:1px solid #e7c7af;border-radius:12px;padding:14px;font-weight:700}
button[aria-pressed=true] {background:#ffdfae;border-color:#be391a}
button:disabled {cursor:default;opacity:.6}
small {display:block;font-size:13px;font-weight:500;margin-top:6px}
aside {position:sticky;top:18px;background:white;padding:24px;border-radius:22px;text-align:center}
svg {max-width:230px;margin:0 auto 16px}
.add {width:100%;background:#a93518;color:white;margin-top:14px}
.row {display:flex;align-items:center;justify-content:space-between;text-align:left;gap:12px;font-size:14px;margin-bottom:12px}
.row button {padding:6px}
@media(max-width:800px){.builder{grid-template-columns:1fr;gap:24px}button{padding:9px 4px;font-size:14px}.options{gap:6px}}
</style>
