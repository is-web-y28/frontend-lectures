<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { eventId, pathForEvent, venue } from '../../../shared/routes'
import type { RegistrationsApi } from '../../../shared/api'
import type { Draft, Registration } from '../../../shared/registrations'
import RegistrationForm from '../components/RegistrationForm.vue'

const props = defineProps<{ api: RegistrationsApi }>()
const route = useRoute()
const row = ref<Registration>()
const pending = ref(false)
const message = ref('')
const error = ref('')
const heading = ref<HTMLHeadingElement>()
const id = computed(() => String(route.params.registrationId))
const activeEvent = computed(() => String(route.params.eventId ?? eventId))
const search = computed(() => route.fullPath.slice(route.path.length))

watch([activeEvent, id], async ([eventId, id], _old, onCleanup) => {
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  row.value = undefined
  error.value = ''
  message.value = ''
  await nextTick()
  heading.value?.focus()
  try {
    const value = await props.api.getRegistration(eventId, id, controller.signal)
    if (!controller.signal.aborted) row.value = value
  } catch (reason) {
    if (!controller.signal.aborted) error.value = reason instanceof Error ? reason.message : 'Ошибка чтения'
  }
}, { immediate: true })

async function save(draft: Draft) {
  pending.value = true
  error.value = ''
  message.value = ''
  const requested = id.value
  try {
    const value = await props.api.saveRegistration(activeEvent.value, requested, draft)
    if (id.value === requested) {
      row.value = value
      message.value = 'Заявка сохранена'
    }
  } catch (reason) {
    if (id.value === requested) error.value = reason instanceof Error ? reason.message : 'Ошибка сохранения'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="card">
    <h2 ref="heading" tabindex="-1">Детали заявки<span v-if="row"> · {{ row.name }}</span></h2>
    <p v-if="row">Сохранено мест: {{ row.count }}</p>
    <RegistrationForm v-if="row" :key="row.id" :event-name="venue" :initial="row" :pending="pending" @submit="save" />
    <p v-else-if="!error" role="status">Загрузка заявки…</p>
    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <p v-if="message" role="status">{{ message }}</p>
    <RouterLink :to="pathForEvent(activeEvent) + search">К заявкам</RouterLink>
  </section>
</template>
