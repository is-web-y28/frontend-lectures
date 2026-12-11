<script setup>
const props = defineProps(['error'])
const missing = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => missing.value ? 'Событие не найдено' : 'Не удалось загрузить событие' })
</script>

<template>
  <main>
    <h1>{{ missing ? 'Событие не найдено' : 'Не удалось загрузить событие' }}</h1>
    <a v-if="missing" href="/">Вернуться в программу</a>
    <button v-else type="button" @click="reloadNuxtApp({ force: true })">Повторить</button>
  </main>
</template>
