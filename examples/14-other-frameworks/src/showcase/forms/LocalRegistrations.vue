<script setup lang="ts">
import { computed, ref } from 'vue'
import RegistrationForm from '../../apps/vue/components/RegistrationForm.vue'
import { initialRows } from '../../shared/fixtures'
import { venue } from '../../shared/routes'
import type { Draft } from '../../shared/registrations'
import type { LocalMode } from './mode'

defineProps<{ mode: LocalMode }>()
const rows = ref(initialRows())
const screen = ref<'event' | 'schedule'>('event')
const seats = computed(() => rows.value.reduce((sum, row) => sum + row.count, 0))
const added = ref('')

function add(draft: Draft) {
  rows.value.push({ ...draft, id: crypto.randomUUID() })
  added.value = 'Добавлена заявка: ' + draft.name
}
</script>

<template>
  <h1>{{ venue }} · Vue</h1>
  <template v-if="mode === 'shared'">
    <nav class="toolbar" aria-label="Экраны сводки">
      <button type="button" :aria-pressed="screen === 'event'" @click="screen = 'event'">Карточка</button>
      <button type="button" :aria-pressed="screen === 'schedule'" @click="screen = 'schedule'">Расписание</button>
    </nav>
    <section class="card">
      <h2>{{ screen === 'event' ? 'Карточка события' : 'Расписание' }}</h2>
      <RegistrationForm v-if="screen === 'event'" :event-name="venue" @submit="add" />
      <p role="status">Занято мест: {{ seats }}</p>
    </section>
  </template>
  <template v-else>
    <div class="cards">
      <section class="card">
        <h2>Карточка события</h2>
        <RegistrationForm :event-name="venue" :snapshot="mode === 'snapshot'" @submit="add" />
      </section>
      <section v-if="mode === 'instances'" class="card">
        <h2>Расписание</h2>
        <RegistrationForm event-name="Расписание" @submit="add" />
      </section>
    </div>
    <p class="status" role="status">{{ added }}</p>
    <h2>Локальные заявки</h2>
    <ul class="rows">
      <li v-for="row of rows" :key="row.id">{{ row.name }} · {{ row.count }}</li>
    </ul>
  </template>
</template>
