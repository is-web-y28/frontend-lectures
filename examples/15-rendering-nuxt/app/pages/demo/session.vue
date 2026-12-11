<script setup>
const favorite = useCookie('meetup-demo-favorite', { default: () => false })
</script>

<template>
  <article>
    <h1>Избранное в этой сессии</h1>
    <p>{{ favorite ? 'Встреча отмечена' : 'Отметки нет' }}</p>
    <button type="button" :aria-pressed="favorite" @click="favorite = !favorite">
      {{ favorite ? 'Снять отметку' : 'Отметить встречу' }}
    </button>
  </article>
</template>
