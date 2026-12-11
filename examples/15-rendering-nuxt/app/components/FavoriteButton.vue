<script setup>
const props = defineProps(['slug'])
const key = 'meetup-favorite:' + props.slug
const favorite = ref(false)
onMounted(() => { favorite.value = localStorage.getItem(key) === 'true' })
function toggle() {
  favorite.value = !favorite.value
  localStorage.setItem(key, String(favorite.value))
}
</script>

<template>
  <button type="button" :aria-pressed="favorite" @click="toggle">
    {{ favorite ? 'В избранном' : 'В избранное' }}
  </button>
</template>
