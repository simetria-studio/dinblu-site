<script setup>
import { X } from '@lucide/vue'
const props = defineProps({brand:Object, order:String, label:String, choices:Array, times:Array})
const dialog = ref()
const choice = ref('')
const time = ref('')
const done = ref(false)
const choicesList = computed(()=>props.choices || props.brand.options)
function open() {
  choice.value = choicesList.value[0]
  time.value = ''
  done.value = false
  dialog.value.showModal()
}
</script>
<template>
  <button class="book" @click="open">{{ label || brand.cta }} ↗</button>
  <dialog ref="dialog" aria-labelledby="booking-title" @click.self="dialog.close()">
    <div class="content">
      <button class="close" aria-label="Fechar" @click="dialog.close()"><X/></button>
      <strong>{{ brand.name }}</strong>
      <h2 id="booking-title">{{ done ? 'Resumo da simulação' : label || brand.title }}</h2>
      <p v-if="order" class="order">{{ order }}</p>
      <form v-if="!done" @submit.prevent="done=true">
        <label>{{ order ? 'Opção' : 'Atendimento' }}
          <select v-model="choice"><option v-for="item in choicesList" :key="item">{{ item }}</option></select>
        </label>
        <label>Horário
          <select v-model="time" required><option disabled value="">Escolha um horário</option><option v-for="slot in times || brand.slots" :key="slot">{{ slot }}</option></select>
        </label>
        <button class="book">Confirmar simulação</button>
      </form>
      <div v-else role="status">
        <b>{{ choice }}</b><p>{{ time }}</p><p>{{ brand.address }}</p>
        <button class="book" @click="dialog.close()">Concluir</button>
      </div>
      <small>Demonstração fictícia. Nenhuma reserva, compra ou cobrança será feita.</small>
    </div>
  </dialog>
</template>
<style scoped>
button {cursor:pointer}
.book {display:inline-flex;justify-content:center;align-items:center;font-weight:750;font-size:15px;background:var(--brand);color:white;padding:14px 20px;border-radius:6px}
.book:hover {filter:brightness(1.25)}
dialog {margin:auto;border:0;border-radius:14px;width:min(92%,470px);color:#172333}
dialog::backdrop {background:#0d192ab8}
.content {position:relative;padding:clamp(22px,5vw,36px)}
.close {position:absolute;right:20px;top:20px}
strong {color:var(--brand)}
h2 {font-size:28px;line-height:1.12;font-weight:750;letter-spacing:-.04em;margin:18px 0}
label,select {display:block;width:100%}
label {font-weight:700;font-size:14px;margin-top:16px}
select {font-size:16px;font-weight:450;margin-top:6px;padding:12px;border:1px solid #bbc6cf;border-radius:6px}
dialog .book {width:100%;margin:22px 0 14px}
small {display:block;color:#566374}
.order {white-space:pre-line;background:#f4f6f7;padding:12px;border-radius:6px}
</style>
