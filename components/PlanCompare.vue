<script setup>
import { Check, Minus } from '@lucide/vue'

defineProps({ plans: Array, heading: Object, product: String })
</script>

<template>
  <section class="compare block-space">
    <div class="eyebrow">{{ heading.label }}</div>
    <h2>{{ heading.title }}</h2>
    <p>{{ heading.intro }}</p>
    <div class="scroll" role="region" :aria-label="heading.title" tabindex="0">
      <table :class="{volume:plans.length > 6}">
        <thead>
          <tr>
            <th scope="col">{{ heading.column }}</th>
            <th v-for="plan in plans" :key="plan.name" scope="col">
              <small v-if="plan.popular" class="popular">Mais Popular</small>
              {{ plan.name }}
              <small>{{ plan.detail }}</small>
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="name in heading.rows" :key="name">
            <tr v-if="heading.groups?.[name]" class="group">
              <th :colspan="plans.length + 1">{{ heading.groups[name] }}</th>
            </tr>
            <tr>
              <th scope="row">{{ name }}</th>
              <td v-for="plan in plans" :key="plan.name">
                <Check v-if="plan.features.includes(name)" color="#00865d" aria-label="Incluído" role="img" :size="16" :stroke-width="2.7"/>
                <Minus v-else color="#92a2b8" aria-label="Não incluído" role="img" :size="14"/>
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Preço sob consulta</th>
            <td v-for="plan in plans" :key="plan.name">
              <NuxtLink :aria-label="'Consultar preço do plano '+plan.name" :to="{path:'/contato',query:{solucao:product,plano:plan.name}}">{{ heading.choose }}</NuxtLink>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="note">{{ heading.note }}
      <NuxtLink v-if="heading.contact" :to="{path:'/contato',query:{solucao:product}}">{{ heading.contact }}</NuxtLink>
    </p>
  </section>
</template>

<style scoped>
.compare .note {font-size:14px}
.note a {margin-left:6px}
.popular {color:#00694b;font-weight:750;margin:0 0 4px}
tbody tr.group th {background:#eaf2ff;color:#114da6;font-weight:700}
.scroll {margin-top:22px;border:1px solid #dbe5f1;border-radius:14px;overflow:auto}
table {width:100%;font-size:13px;line-height:1.25;border-collapse:separate;border-spacing:0}
th,td {padding:5px 8px;text-align:center;border-bottom:1px solid #e7edf5;background:white}
thead th {min-width:118px;background:#edf4ff;color:#114da6;font-size:14px;padding-block:12px}
.volume thead th {min-width:88px;font-size:13px;padding-inline:4px}
th:first-child {width:24%;min-width:180px;position:sticky;left:0;text-align:left;padding-left:16px;border-right:1px solid #dbe5f1}
.volume th:first-child {min-width:150px;width:16%}
tbody th {font-weight:550}
tbody tr:nth-child(even)>* {background:#f8faff}
tbody tr:hover>* {background:#eef6ff}
small {display:block;font-size:11px;font-weight:500;color:#4b6079;margin-top:4px}
svg {margin:auto}
tfoot>* >* {background:#f2f7ff;padding:9px 4px;border:0}
a {display:inline-block;color:#064ebd;font-weight:700;padding:6px 8px;border-radius:7px;border:1px solid #c1d7fb;background:white;font-size:12px}
a:hover {background:var(--blue);color:white}
@media(max-width:700px){th:first-child,.volume th:first-child{min-width:126px;padding-left:9px}table{font-size:12px}thead th{min-width:108px;font-size:13px}}
</style>
