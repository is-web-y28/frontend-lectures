<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Pagination from '../../apps/vue/components/Pagination.vue'
import { firstPage, getEmptyMessage, getLastPage, parseListParams, toSearch } from '../../shared/listParams'
import { defaultSearch, listingPath } from '../../shared/routes'
import type { ListParams } from '../../shared/listParams'
import { getPreviewPage } from './fixture'

const route = useRoute()
const router = useRouter()
const search = computed(() => route.fullPath.split('?')[1] ?? '')
const params = computed(() => parseListParams(new URLSearchParams(search.value)))
const local = ref(false)
const localFilter = ref(false)
const filter = computed(() => local.value ? localFilter.value : params.value.minSeats === 2)
const result = computed(() => getPreviewPage(filter.value ? 2 : 1, params.value.page))
const lastPage = computed(() => getLastPage(result.value.total))
const heading = ref<HTMLHeadingElement>()

function navigate(next: ListParams) {
  return router.push(route.path + toSearch(next))
}

function setFilter(event: Event) {
  const checked = (event.target as HTMLInputElement).checked
  if (local.value) localFilter.value = checked
  else void navigate({ ...params.value, minSeats: checked ? 2 : 1, page: firstPage })
}

onMounted(() => heading.value?.focus())
</script>

<template>
  <section class="card" aria-labelledby="list-title">
    <h2 id="list-title" ref="heading" tabindex="-1">Выдача по адресу</h2>
    <div class="toolbar">
      <label><input :checked="filter" type="checkbox" @change="setFilter"> От двух мест</label>
      <label><input v-model="local" type="checkbox"> Локальный фильтр</label>
      <span>Страница {{ params.page }}</span>
    </div>
    <ul v-if="result.items.length" class="rows" aria-label="Заявки">
      <li v-for="row of result.items" :key="row.id">
        <span>{{ row.name }}</span> · {{ row.count }}
      </li>
    </ul>
    <div v-else-if="result.total > 0">
      <p>Такой страницы нет. Найдено заявок: {{ result.total }}</p>
      <button type="button" @click="navigate({ ...params, page: lastPage })">На последнюю страницу</button>
    </div>
    <p v-else>{{ getEmptyMessage(result.totalUnfiltered) }}</p>
    <Pagination :page="params.page" :last-page="lastPage" @change="page => navigate({ ...params, page })">
      <a :href="'#' + listingPath + defaultSearch" target="_blank" rel="noopener">Открыть страницу 2 в новой вкладке</a>
    </Pagination>
  </section>
</template>
