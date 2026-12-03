<script setup lang="ts">
import { ref } from 'vue'

const favorite = ref(false)
</script>

<template>
  <button type="button" :aria-pressed="favorite" @click="favorite = !favorite">
    В избранное
  </button>
</template>

<style scoped>
button {
  background: #e3eafe;
  color: #233363;
  border: 1px solid #6679af;
  border-radius: 0.4rem;
  padding: 0.4rem 0.7rem;
  font: inherit;
}
button[aria-pressed='true'] { background: #233363; color: white; }
</style>
