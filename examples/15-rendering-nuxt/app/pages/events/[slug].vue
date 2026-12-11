<script setup>
const route = useRoute()
const { data: meeting, error } = await useFetch(() => '/api/events/' + route.params.slug)
function pageError(cause) {
  return createError({ statusCode: cause.statusCode || 503, statusMessage: 'Event unavailable' })
}
if (error.value) throw pageError(error.value)
watch(error, cause => { if (cause) showError(pageError(cause)) })
useSeoMeta({
  title: () => meeting.value?.title,
  ogTitle: () => meeting.value?.title,
  description: () => meeting.value?.description
})
</script>

<template>
  <article v-if="meeting">
    <h1>{{ meeting.title }}</h1>
    <p>{{ meeting.description }}</p>
    <p>Аудитория {{ meeting.room }}</p>
    <FavoriteButton :key="String(route.params.slug)" :slug="String(route.params.slug)" />
    <p><NuxtLink :to="route.params.slug === 'frontend-meetup' ? '/events/vue-meetup' : '/events/frontend-meetup'" no-prefetch>Другая встреча</NuxtLink></p>
  </article>
</template>
