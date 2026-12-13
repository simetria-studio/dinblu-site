<script setup>
import { Send, ArrowUpRight, Clock, Mail, Headphones, MessageCircle } from '@lucide/vue'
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
      <div class="wrap contact">
        <section class="intro">
          <h1>Fale com a Dinblu</h1>
          <p>Quer ver um sistema em ação, comparar planos ou conversar sobre um projeto? Conte pra gente o que você precisa.</p>
          <address>
            <a href="https://wa.me/5541988509971" target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true"/>
              <span><b>WhatsApp</b>(41) 98850-9971</span>
              <ArrowUpRight aria-hidden="true"/>
            </a>
            <a href="mailto:contato@dinblu.com.br">
              <Mail aria-hidden="true"/>
              <span><b>Comercial</b>contato@dinblu.com.br</span>
              <ArrowUpRight aria-hidden="true"/>
            </a>
            <a href="mailto:suporte@dinblu.com.br">
              <Headphones aria-hidden="true"/>
              <span><b>Suporte técnico</b>suporte@dinblu.com.br</span>
              <ArrowUpRight aria-hidden="true"/>
            </a>
            <div>
              <Clock aria-hidden="true"/>
              <span><b>Horário de atendimento</b>Segunda a sexta, das 9h às 18h</span>
            </div>
          </address>
        </section>
        <form @submit.prevent="submit" :aria-busy="sending">
          <h2>Envie sua mensagem</h2>
          <div class="fields">
            <label>Nome
              <input v-model.trim="form.nome" name="nome" required autocomplete="name" placeholder="Seu nome">
            </label>
            <label>E-mail
              <input v-model.trim="form.email" name="email" required type="email" autocomplete="email" placeholder="voce@empresa.com.br">
            </label>
            <label>Empresa <span>(opcional)</span>
              <input v-model.trim="form.empresa" name="empresa" autocomplete="organization" placeholder="Nome da empresa">
            </label>
            <label>Solução de interesse
              <select v-model="form.solucao" name="solucao">
                <option value="">Ainda não sei</option>
                <option v-for="s in solutions" :key="s.to" :value="s.name">{{ s.name }}</option>
                <option>Dúvidas</option>
              </select>
            </label>
            <label class="message">Mensagem
              <textarea v-model.trim="form.mensagem" name="mensagem" rows="4" required placeholder="Como podemos ajudar?"></textarea>
            </label>
          </div>
          <div class="send">
            <NuxtLink to="/privacidade">Política de privacidade</NuxtLink>
            <button type="submit" class="action" :disabled="sending">
              {{ sending ? 'Enviando…' : 'Enviar mensagem' }} <Send :size="17" aria-hidden="true"/>
            </button>
          </div>
          <p v-if="status" role="status" :class="{error:!status.success}">{{ status.message }}</p>
        </form>
      </div>
    </div>
  </main>
</template>

<style scoped>
.wash {padding-block:clamp(32px,5vw,84px)}
.contact {display:grid;grid-template-columns:40% 60%;max-width:1140px;background:white;border:1px solid #dbe6f4;border-radius:16px;overflow:hidden;box-shadow:0 14px 48px #143c740d}
.intro,form {padding:clamp(28px,3.4vw,50px);min-width:0}
.intro {position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(145deg,#0644ab,#095deb);color:white}
.intro::after {content:'';position:absolute;z-index:-1;right:-165px;bottom:-230px;width:380px;height:380px;border:1px solid #ffffff30;border-radius:50%;box-shadow:0 0 0 34px #ffffff08,0 0 0 72px #ffffff08,0 0 0 115px #ffffff08}
.intro h1 {font-size:clamp(34px,3.15vw,46px)}
.intro h1 + p {color:#edf5ff;font-size:16px;margin-top:16px}
address {font-style:normal;margin-top:32px}
address>* {display:flex;align-items:center;gap:14px;padding:18px 0;border-top:1px solid #ffffff38;font-size:14px;color:#e3efff}
address>*:last-child {padding-bottom:0}
address svg:first-child {background:#ffffff1c;border-radius:8px;width:40px;height:40px;padding:10px;flex:none;color:white}
address svg:last-child {margin-left:auto;width:17px;flex:none}
address b {display:block;color:white;font-size:16px;margin-bottom:3px}
address a:hover span {text-decoration:underline;text-underline-offset:4px}
.contact h2 {font-size:clamp(24px,2.2vw,30px)}
.fields {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:21px 18px;margin:28px 0 24px}
label {font-weight:650;font-size:14px}
label span,.send a {font-weight:500;color:#536780;font-size:13px}
input,textarea,select {display:block;background:#fbfdff;border:1px solid #ccd8e8;border-radius:8px;width:100%;margin-top:8px;padding:11px 12px;font-size:16px;font-weight:450;color:var(--ink)}
input,select {height:48px}
input::placeholder,textarea::placeholder {color:#6b7b91}
:is(input,textarea,select):focus {outline:3px solid #095deb1a;border-color:var(--blue);background:white}
.message {grid-column:1/-1}
textarea {resize:vertical;min-height:110px}
.send {display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.send a {text-decoration:underline;text-underline-offset:3px}
.send a:hover {color:var(--blue)}
.send button {border-radius:8px;cursor:pointer}
button:disabled {opacity:.65;cursor:wait}
form p {color:#007954}
form .error {color:#ac2539}
@media(max-width:980px){
  .contact {grid-template-columns:1fr;max-width:680px}
  address {margin-top:20px}
  address>* {padding:12px 0}
}
@media(max-width:600px){
  .wash {padding-block:20px 36px}
  .intro,form {padding:24px 18px}
  .intro h1 + p {font-size:15px;margin-top:10px}
  address>* {gap:10px;font-size:13px}
  address b {font-size:14px}
  .fields {grid-template-columns:1fr;gap:16px;margin-block:20px}
  .send {flex-direction:column-reverse}
  .send button {width:100%}
}
</style>
