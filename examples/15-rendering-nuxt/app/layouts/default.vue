<template>
  <div>
    <nav aria-label="Навигация"><NuxtLink to="/" no-prefetch>Программа встреч</NuxtLink></nav>
    <main><slot /></main>
  </div>
</template>

<style>
body { max-width: 46rem; margin: 3rem auto; padding: 0 1rem; font: 1.15rem/1.6 system-ui, sans-serif; color: #242025; background: #fffaf4; }
button { font: inherit; padding: .3em .8em; cursor: pointer; }
a { color: #782f25; }
</style>
