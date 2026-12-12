<script setup>
import { solutions, clientUrl } from '~/solutions'
</script>

<template>
  <footer>
    <div class="wrap">
      <div class="columns">
        <div>
          <NuxtLink to="/"><img src="/images/logo.png" alt="Dinblu" width="125"></NuxtLink>
          <a href="mailto:suporte@dinblu.com.br">suporte@dinblu.com.br</a>
          <a :href="clientUrl">Área do cliente ↗</a>
        </div>
        <div>
          <b>Soluções</b>
          <div class="links">
            <NuxtLink v-for="s in solutions" :key="s.to" :to="s.to">{{ s.name }}</NuxtLink>
          </div>
        </div>
        <div>
          <b>Dinblu</b>
          <NuxtLink to="/sobre">Sobre nós</NuxtLink>
          <NuxtLink to="/contato">Contato</NuxtLink>
          <a href="https://www.instagram.com/dinbluu">Instagram</a>
          <a href="https://linkedin.com/company/dinblu">LinkedIn</a>
          <a href="https://www.facebook.com/profile.php?id=61553691382861">Facebook</a>
        </div>
      </div>
      <div class="legal">
        <span>© {{ new Date().getFullYear() }} Dinblu</span>
        <NuxtLink to="/privacidade">Privacidade</NuxtLink>
        <NuxtLink to="/termos">Termos de uso</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {background:#0a2042;font-size:14px;padding:52px 0 30px}
footer .wrap {color:#ccd7eb}
.columns,.links {display:grid;grid-template-columns:1fr 2fr 1fr;gap:34px}
.links {grid-template-columns:1fr 1fr;gap:0 18px}
img {filter:brightness(0) invert(1);margin-bottom:25px}
b {color:white;font-size:16px}
a {display:block;margin-top:13px}
a:hover {color:white;text-decoration:underline}
.legal {display:flex;flex-wrap:wrap;gap:16px;border-top:1px solid #344865;margin-top:38px;padding-top:24px;font-size:13px}
.legal a {margin:0}
.legal span {margin-right:auto}
@media(max-width:800px){.columns {grid-template-columns:1fr}}
</style>
