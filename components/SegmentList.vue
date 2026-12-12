<script setup>
const props = defineProps({ section: Object })
const rows = computed(() => {
  const tags = props.section.tags
  const middle = Math.ceil(tags.length / 2)
  return tags.length > 8 ? [tags.slice(0, middle), tags.slice(middle)] : [tags]
})
</script>

<template>
  <h2>{{ section.title }}</h2>
  <p v-if="section.intro">{{ section.intro }}</p>
  <div id="segmentos" class="moving">
    <div v-for="(row, index) in rows" :key="index" class="track" :style="{ '--duration': Math.max(24, row.length * 4) + 's' }">
      <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2">
        <li v-for="tag in row" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
#segmentos {margin-top:24px;display:grid;gap:12px}
ul {display:flex;flex-wrap:wrap;gap:12px;list-style:none;margin:0;padding:0}
ul[aria-hidden=true] {display:none}
li {display:flex;align-items:center;justify-content:center;gap:12px;padding:14px 22px;border:1px solid #dce7f6;border-radius:14px;background:#f6f9ff;font-weight:600;font-size:15px}
li::before {content:'';width:7px;height:7px;flex:none;border-radius:50%;background:var(--tone)}
@media(prefers-reduced-motion:no-preference){
  .moving {overflow:hidden;mask-image:linear-gradient(to right,transparent,black 5%,black 95%,transparent)}
  .moving .track {display:flex;width:max-content;animation:slide var(--duration) linear infinite}
  .moving .track:nth-child(even) {animation-direction:reverse}
  .moving ul {display:flex;flex-wrap:nowrap;min-width:1216px;padding-right:12px}
  .moving li {flex:1 0 auto;white-space:nowrap;padding-block:18px;transition:background .2s,border-color .2s}
  .moving .track:hover,.moving .track:active {animation-play-state:paused}
  .moving li:hover {border-color:var(--tone);background:white}
}
@keyframes slide {to {transform:translateX(-50%)}}
@media(max-width:600px){
  li {font-size:14px;padding:10px 14px}
  .moving li {max-width:80vw;white-space:normal}
}
</style>
