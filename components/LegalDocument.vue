<script setup>
defineProps({ title:String })
</script>

<template>
  <main class="inside">
    <section class="wash">
      <div class="wrap">
        <div class="eyebrow">Informações legais</div>
        <h1>{{ title }}</h1>
      </div>
    </section>
    <div class="wrap legal">
      <nav aria-label="Documentos">
        <NuxtLink to="/privacidade">Política de privacidade</NuxtLink>
        <NuxtLink to="/termos">Termos e condições</NuxtLink>
        <NuxtLink to="/contato">Contato</NuxtLink>
      </nav>
      <article><slot/></article>
    </div>
  </main>
</template>

<style scoped>
.wash {padding:60px 0}
.legal {display:grid;grid-template-columns:260px minmax(0,760px);gap:7%;align-items:start;padding-block:54px 90px}
nav {position:sticky;top:110px;display:grid;gap:6px}
nav a {padding:12px 16px;font-size:15px;font-weight:650;border-radius:10px}
nav a:hover,.router-link-active {background:#edf5ff;color:var(--blue)}
article :deep(h2) {font-size:24px;margin-bottom:18px}
article :deep(h2:not(:first-child)) {margin-top:40px}
article :deep(ul) {list-style:disc;padding-left:24px;line-height:1.8;color:#4b6079;margin-top:14px}
@media(max-width:850px){.legal{grid-template-columns:1fr;gap:32px;padding-block:30px}nav{position:static}}
</style>
