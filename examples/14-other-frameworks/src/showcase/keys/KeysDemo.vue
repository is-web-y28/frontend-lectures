<script setup lang="ts">
import { computed, ref } from 'vue'
import { initialRows } from '../../shared/fixtures'
import { venue } from '../../shared/routes'
import KeyRow from './KeyRow.vue'

const rows = ref(initialRows())
const showPosition = ref(false)
const hideBoris = ref(false)
const shown = computed(() => rows.value.filter(row => !hideBoris.value || row.id !== 'boris'))

function restoreRows() {
  rows.value = initialRows()
  hideBoris.value = false
}
</script>

<template>
  <h1>{{ venue }} · Vue</h1>
  <div class="toolbar">
    <label><input v-model="showPosition" type="checkbox"> Ключ по позиции</label>
    <label><input v-model="hideBoris" type="checkbox"> Скрыть Бориса</label>
    <button type="button" @click="restoreRows">Восстановить строки</button>
  </div>
  <ul class="rows" :key="String(showPosition)">
    <KeyRow v-for="(row, i) of shown" :key="showPosition ? i : row.id" :row="row"
      @remove="rows = rows.filter(item => item.id !== $event)" />
  </ul>
</template>
