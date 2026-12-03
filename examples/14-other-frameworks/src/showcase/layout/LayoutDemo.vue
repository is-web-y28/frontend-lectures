<script setup lang="ts">
import { ref } from 'vue'
import { venue } from '../../shared/routes'

const breakLayout = ref(true)
const dialog = ref<HTMLDialogElement>()
</script>

<template>
  <h1>{{ venue }} · Vue</h1>
  <div class="toolbar">
    <label><input v-model="breakLayout" type="checkbox"> Длинное имя без переноса</label>
  </div>
  <section class="card layout-grid" :data-break="breakLayout">
    <div>
      <h2 class="long-name">АлександраКонстантинопольскаяПетропавловская</h2>
      <p class="error">Укажите от 1 до 5 мест.</p>
    </div>
    <button type="button" @click="dialog?.showModal()">Удалить заявку</button>
  </section>
  <dialog ref="dialog" aria-labelledby="confirm-title">
    <h2 id="confirm-title">Удалить заявку?</h2>
    <form method="dialog" class="toolbar">
      <button type="submit" autofocus>Отмена</button>
      <button type="submit">Подтвердить</button>
    </form>
  </dialog>
</template>
