<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { defaultSearch, listingPath, venue } from '../../shared/routes'
</script>

<template>
  <h1>{{ venue }} · Vue</h1>
  <nav class="toolbar" aria-label="Навигация">
    <RouterLink to="/">Расписание</RouterLink>
    <RouterLink :to="listingPath + defaultSearch">Заявки · страница 2</RouterLink>
  </nav>
  <RouterView />
</template>
