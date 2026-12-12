<script setup>
defineProps({ flavors:Array, slices:Number })
</script>

<template>
  <svg viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="150" cy="150" r="144" fill="#bf5f21"/>
    <circle cx="150" cy="147" r="142" fill="#efa648"/>
    <circle cx="150" cy="147" r="127" fill="#ffc960" stroke="#cc4624" stroke-width="6"/>
    <g v-for="n in slices" :key="n" :transform="'rotate('+ (n-1)*360/slices +' 150 150)'">
      <path d="M150 150V17" stroke="#ac5d21" stroke-width="2"/>
      <g :transform="'rotate('+180/slices+' 150 150)'">
        <circle cx="143" cy="54" r="18" :fill="flavors[(n-1)%flavors.length]?.color || '#bf3522'"/>
        <circle cx="157" cy="91" r="13" :fill="flavors[(n-1)%flavors.length]?.color || '#bf3522'"/>
        <ellipse cx="131" cy="88" rx="6" ry="12" fill="#498338" transform="rotate(35 131 88)"/>
        <circle cx="168" cy="57" r="6" fill="none" stroke="#513222" stroke-width="4"/>
      </g>
    </g>
  </svg>
</template>

<style scoped>
svg {width:100%;filter:drop-shadow(0 18px 17px #5e220b30)}
</style>
