<script setup lang="ts">
import { ref } from 'vue'
import type { Registration } from '../../shared/registrations'

defineProps<{ row: Registration }>()
defineEmits<{ remove: [id: string] }>()
const note = ref('')
</script>

<template>
  <li class="key-row">
    <label class="field field-name">{{ row.name }} · черновик
      <input v-model="note">
    </label>
    <button type="button" @click="$emit('remove', row.id)">Удалить {{ row.name }}</button>
  </li>
</template>
