<script setup lang="ts">
import { firstPage } from '../../../shared/listParams'

defineProps<{ page: number; lastPage: number }>()
defineEmits<{ change: [page: number] }>()
</script>

<template>
  <div class="toolbar">
    <button type="button" :disabled="page === firstPage" @click="$emit('change', page - 1)">Назад по списку</button>
    <button type="button" :disabled="page >= lastPage" @click="$emit('change', page + 1)">Дальше по списку</button>
    <slot />
  </div>
</template>
