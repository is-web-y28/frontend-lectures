<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { isSeatCountValid } from '../../shared/registrations'

const name = ref('')
const count = ref<number | string>(1)
const invalid = computed(() => !isSeatCountValid(count.value))
const { locale, t } = useI18n({ useScope: 'global' })
watch(locale, value => { document.documentElement.lang = value }, { immediate: true })
</script>

<template>
  <h1>Frontend Meetup · Vue</h1>
  <label class="toolbar">Язык / Language
    <select v-model="locale">
      <option value="ru">Русский</option>
      <option value="en">English</option>
    </select>
  </label>
  <div class="card toolbar">
    <label class="field field-name">{{ t('name') }}
      <input v-model="name">
    </label>
    <label class="field field-count">{{ t('count') }}
      <input v-model.number="count" type="number" min="1" max="5"
        :aria-invalid="invalid" :aria-describedby="invalid ? 'count-error' : undefined">
    </label>
    <p v-if="invalid" class="error" id="count-error" role="status">{{ t('invalidCount', { min: 1, max: 5 }) }}</p>
  </div>
  <ul class="rows">
    <li v-for="seats in [1, 2, 5]" :key="seats">{{ t('seats', seats) }}</li>
  </ul>
</template>
