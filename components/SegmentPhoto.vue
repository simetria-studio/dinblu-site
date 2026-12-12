<script setup>
defineProps({ tile: Number })
</script>

<template>
  <div aria-hidden="true" class="photo">
    <img src="/images/segmentos.jpg" alt="" :style="{ left: -(tile % 3) * 101 - .5 + '%', top: -Math.floor(tile / 3) * 101 - .5 + '%' }">
  </div>
</template>

<style scoped>
.photo {position:relative;overflow:hidden;aspect-ratio:1.5;border-radius:24px;background:#e6effa}
.photo img {position:absolute;width:303%;height:303%;max-width:none}
</style>
