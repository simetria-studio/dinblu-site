<script setup>
import { ArrowRight, Clock, Mail, Headphones } from '@lucide/vue'
import { solutions } from '~/solutions'

useSeoMeta({title:'Contato | Dinblu',description:'Fale com a Dinblu sobre um sistema de gestão, uma demonstração ou um projeto digital.'})
const route = useRoute()
const interest = solutions.find(item => item.name === route.query.solucao)?.name || ''
const plan = typeof route.query.plano === 'string' ? route.query.plano.slice(0,50) : ''
const form = reactive({
  nome:'', email:'', empresa:'', solucao:interest,
  mensagem:interest && plan ? 'Gostaria de receber uma proposta para o plano ' + plan + ' do ' + interest + '.' : ''
})
const sending = ref(false)
const status = ref(null)
async function submit() {
  if (sending.value) return
  sending.value = true
  status.value = null
  try {
    const response = await $fetch('/api/contato', { method:'POST', body:{ ...form } })
    status.value = response
    if (response.success) {
      Object.assign(form, { nome:'', email:'', empresa:'', solucao:'', mensagem:'' })
    }
  } catch {
    status.value = {success:false, message:'Não foi possível enviar. Tente novamente ou escreva para contato@dinblu.com.br.'}
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <main class="inside">
    <div class="wash">
      <div class="wrap split">
        <section>
          <div class="eyebrow">Contato</div>
          <h1>Como podemos <span>ajudar?</span></h1>
          <p>Peça uma demonstração, consulte os planos ou conte o que precisa para seu projeto.</p>
          <address>
            <a href="mailto:contato@dinblu.com.br"><Mail/> contato@dinblu.com.br</a>
            <a href="mailto:suporte@dinblu.com.br"><Headphones/> suporte@dinblu.com.br</a>
            <div><Clock/> Segunda a sexta, das 9h às 18h</div>
          </address>
        </section>
        <form @submit.prevent="submit">
          <h2>Envie sua mensagem</h2>
          <label>Nome<input v-model.trim="form.nome" required autocomplete="name" placeholder="Seu nome"></label>
          <label>E-mail<input v-model.trim="form.email" required type="email" autocomplete="email" placeholder="voce@empresa.com.br"></label>
          <label>Empresa (opcional)<input v-model.trim="form.empresa" autocomplete="organization"></label>
          <label>Solução de interesse
            <select v-model="form.solucao">
              <option value="">Ainda não sei</option>
              <option v-for="s in solutions" :key="s.to">{{ s.name }}</option>
              <option>Dúvidas</option>
            </select>
          </label>
          <label>Mensagem<textarea v-model.trim="form.mensagem" rows="4" required placeholder="Escreva sua dúvida ou descreva seu projeto"></textarea></label>
          <button type="submit" class="action" :disabled="sending">{{ sending ? 'Enviando…' : 'Enviar mensagem' }} <ArrowRight :size="18"/></button>
          <p v-if="status" role="status" :class="{error:!status.success}">{{ status.message }}</p>
        </form>
      </div>
    </div>
  </main>
</template>

<style scoped>
address {font-style:normal;margin:36px 0}
address>* {display:flex;align-items:center;gap:12px;margin:18px 0;font-size:15px;font-weight:600}
address svg {color:var(--blue)}
address a:hover {text-decoration:underline}
form {background:white;border:1px solid #dbe6f4;border-radius:24px;padding:clamp(20px,3vw,42px);box-shadow:0 16px 50px #0628600c}
form h2 {font-size:26px}
label {display:block;margin:18px 0;font-weight:650;font-size:14px}
input,textarea,select {display:block;border:1px solid #c8d6e8;border-radius:9px;width:100%;margin-top:7px;padding:11px 14px;font-size:16px;font-weight:450;outline-color:var(--blue)}
button {width:100%;cursor:pointer}
button:disabled {opacity:.65;cursor:wait}
form p {color:#007954}
form .error {color:#ac2539}
</style>
