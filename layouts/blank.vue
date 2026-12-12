<template>
  <div>
    <div class="demo">
      <NuxtLink to="/solucoes/desenvolvimento-sites">← Voltar à Dinblu</NuxtLink>
      <span>Site de demonstração</span>
      <NuxtLink to="/contato?solucao=Sites">Quero um site assim ↗</NuxtLink>
    </div>
    <slot/>
  </div>
</template>

<style scoped>
.demo {display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 6%;font-size:14px;font-weight:600;background:#0b2144;color:white}
a:hover {text-decoration:underline}
@media(max-width:600px){.demo{font-size:12px}.demo span{display:none}}
</style>
