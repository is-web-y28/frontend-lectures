<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { debounceDelay, firstPage, getEmptyMessage, getLastPage, parseListParams, toSearch } from '../../../shared/listParams'
import { eventId } from '../../../shared/routes'
import type { RegistrationsApi } from '../../../shared/api'
import type { ListParams } from '../../../shared/listParams'
import Pagination from '../components/Pagination.vue'
import { useRegistrationList } from '../composables/useRegistrationList'

const props = withDefaults(defineProps<{ api: RegistrationsApi; cancelPrevious?: boolean }>(), { cancelPrevious: true })
const route = useRoute()
const router = useRouter()
const activeEvent = computed(() => String(route.params.eventId ?? eventId))
const search = computed(() => route.fullPath.split('?')[1] ?? '')
const params = computed(() => parseListParams(new URLSearchParams(search.value)))
const { result, error, loading, status, retry } = useRegistrationList(props.api, activeEvent, search, props.cancelPrevious)
const rows = computed(() => result.value?.items)
const total = computed(() => result.value?.total ?? 0)
const totalUnfiltered = computed(() => result.value?.totalUnfiltered ?? 0)
const lastPage = computed(() => getLastPage(total.value))

const draft = ref(params.value.q)
const heading = ref<HTMLHeadingElement>()
let timer: number | undefined

function navigate(next: ListParams) {
  return router.push(route.path + toSearch(next))
}

function setFilter(event: Event) {
  const checked = (event.target as HTMLInputElement).checked
  void navigate({ ...params.value, minSeats: checked ? 2 : 1, page: firstPage })
}

function setDraft(event: Event) {
  draft.value = (event.target as HTMLInputElement).value
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    const q = draft.value.trim()
    if (q !== params.value.q) void navigate({ ...params.value, q, page: firstPage })
  }, debounceDelay)
}

watch(search, () => {
  window.clearTimeout(timer)
  draft.value = params.value.q
})
onUnmounted(() => window.clearTimeout(timer))
onMounted(() => heading.value?.focus())
</script>

<template>
  <section class="card" aria-labelledby="list-title">
    <h2 id="list-title" ref="heading" tabindex="-1">Заявки из API</h2>
    <div class="toolbar">
      <label class="field field-name">Поиск по имени
        <input :value="draft" type="search" @input="setDraft">
      </label>
      <label><input :checked="params.minSeats === 2" type="checkbox" @change="setFilter"> От двух мест</label>
      <span>Страница {{ params.page }}</span>
    </div>
    <div v-if="loading">
      <p role="status">Загрузка заявок…</p>
      <div class="skeleton" aria-hidden="true"></div>
    </div>
    <div v-else-if="error">
      <p class="error" role="alert">{{ error }}</p>
      <button type="button" @click="retry">Повторить</button>
    </div>
    <ul v-else-if="rows?.length" class="rows" aria-label="Заявки">
      <li v-for="row of rows" :key="row.id">
        <RouterLink :to="route.path + '/' + row.id + toSearch(params)"
          :aria-label="'Открыть заявку: ' + row.name">{{ row.name }}</RouterLink>
        · {{ row.count }}
      </li>
    </ul>
    <div v-else-if="total > 0">
      <p>Такой страницы нет. Найдено заявок: {{ total }}</p>
      <button type="button" @click="navigate({ ...params, page: lastPage })">На последнюю страницу</button>
    </div>
    <p v-else>{{ getEmptyMessage(totalUnfiltered) }}</p>
    <Pagination :page="params.page" :last-page="lastPage" @change="page => navigate({ ...params, page })" />
    <p class="status" role="status">{{ status }}</p>
  </section>
</template>
