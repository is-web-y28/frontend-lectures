<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  mode: 'form' | 'snapshot' | 'instances' | 'keys' | 'shared' | 'route' | 'api' | 'layout' | 'locale' | 'solid' | 'dialogs'
  initialFramework?: 'vue' | 'react'
  path?: string
  failure?: 'read' | 'write'
  unsafe?: boolean
  linkOnly?: boolean
}>(), { initialFramework: 'vue' })

const framework = ref(props.initialFramework)
const revision = ref(0)
const fixedModes = ['layout', 'solid', 'dialogs']
function makeSource(embedded: boolean) {
  const params = new URLSearchParams({ mode: props.mode, framework: framework.value })
  if (props.failure) params.set(props.failure, 'fail')
  if (props.unsafe) params.set('race', 'unsafe')
  if (embedded) params.set('embedded', '1')
  return import.meta.env.BASE_URL + 'examples/14-other-frameworks/index.html?' + params
    + (props.path ? '#' + props.path : '')
}
const source = computed(() => makeSource(false))
const embeddedSource = computed(() => makeSource(true))
</script>

<template>
  <section class="framework-demo" aria-label="Сравнение реализаций Frontend Meetup">
    <div class="toolbar">
      <label v-if="!linkOnly && !fixedModes.includes(mode)">Реализация
        <select v-model="framework">
          <option value="vue">Vue</option>
          <option value="react">React</option>
          <option v-if="mode === 'form'" value="angular">Angular</option>
          <option v-if="mode === 'form'" value="svelte">Svelte</option>
        </select>
      </label>
      <button v-if="!linkOnly" type="button" @click="revision++">Начать заново</button>
      <a :href="source" target="_blank" rel="noopener">Открыть отдельно ↗</a>
    </div>
    <div v-if="!linkOnly" class="stage">
      <iframe :key="embeddedSource + revision" :src="embeddedSource" loading="lazy"
        :title="'Frontend Meetup · ' + (mode === 'solid' ? 'SolidJS' : mode === 'dialogs' ? 'Сравнение диалогов' : framework)" />
    </div>
  </section>
</template>

<style scoped>
.framework-demo {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 0.45rem;
  min-height: 0;
  min-width: 0;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  color: var(--fg-dim);
}
.toolbar button, .toolbar a, .toolbar select {
  color: var(--fg);
  background: var(--surface-bg);
  border: 1px solid var(--surface-border);
  border-radius: 0.35rem;
  padding: 0.25rem 0.45rem;
  font: inherit;
}
.toolbar :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.stage {
  position: relative;
  flex: 1 1 0;
  min-height: 16rem;
  border: 1px solid var(--surface-border);
  border-radius: 0.55rem;
  overflow: hidden;
  background: white;
}
iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
</style>
