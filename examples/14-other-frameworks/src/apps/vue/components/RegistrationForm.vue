<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import { makeDraft } from '../../../shared/registrations'
import type { Draft } from '../../../shared/registrations'

const props = defineProps<{
  eventName: string
  snapshot?: boolean
  initial?: Draft
  pending?: boolean
}>()
const emit = defineEmits<{ submit: [draft: Draft] }>()
const id = useId()
const input = ref<HTMLInputElement>()
const name = ref(props.initial?.name ?? '')
const count = ref<number | string>(props.initial?.count ?? 1)
const draft = computed(() => makeDraft(name.value, count.value))
const trace = ref('')

function setFive() {
  count.value = 5
  trace.value = 'В обработчике: ' + count.value
}

async function submit() {
  if (!draft.value || props.pending) return
  emit('submit', draft.value)
  if (props.initial) return
  name.value = ''
  count.value = 1
  await nextTick()
  input.value?.focus()
}
</script>

<template>
  <form class="toolbar" :aria-label="eventName" @submit.prevent="submit">
    <div class="field field-name">
      <label :for="id + '-name'">Имя</label>
      <input :id="id + '-name'" ref="input" v-model="name" required autocomplete="off">
    </div>
    <div class="field field-count">
      <label :for="id + '-count'">Число мест</label>
      <input :id="id + '-count'" v-model.number="count" type="number" min="1" max="5" required>
    </div>
    <button type="submit" :disabled="!draft || pending">{{ initial ? 'Сохранить' : 'Добавить' }}</button>
    <button v-if="snapshot" type="button" @click="setFive">Установить 5</button>
    <output v-if="snapshot" aria-live="polite">{{ trace }}</output>
  </form>
</template>
