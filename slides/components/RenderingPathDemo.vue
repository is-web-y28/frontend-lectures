<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import VClickGap from '@slidev/client/builtin/VClickGap.vue'

type Mode = 'CSR' | 'SSR'
const props = defineProps<{ initialMode: Mode }>()
const modes: Mode[] = ['CSR', 'SSR']
const phases = ['Запрос', 'Документ', 'Загрузка', 'Действие']
const mode = ref<Mode>(props.initialMode)
const favorite = ref(false)
const { $clicks } = useSlideContext()
const { go, currentPage } = useNav()
const step = computed(() => Math.max(0, Math.min($clicks.value, 3)))
const serverRendering = computed(() => mode.value === 'SSR')
const cardVisible = computed(() => step.value >= (serverRendering.value ? 1 : 3))
const documentCode = computed(() => serverRendering.value
  ? '<h1>Frontend Meetup</h1>\n<p>Аудитория 201</p>'
  : '<div id="app"></div>\n<script src="app.js">…<\/script>')
const frames = {
  CSR: [
    ['GET', 'Браузер запрашивает страницу встречи.'],
    ['HTML', 'Сервер отдаёт HTML с пустым контейнером и ссылкой на модуль.'],
    ['JSON', 'Модуль запрашивает событие у API. В браузер приходит номер аудитории.'],
    ['DOM', 'Vue строит карточку из данных и подключает обработчик кнопки.'],
  ],
  SSR: [
    ['GET', 'Браузер запрашивает ту же страницу встречи.'],
    ['HTML', 'Сервер читает запись и подставляет аудиторию в HTML. Карточку уже можно прочитать.'],
    ['JS', 'Браузер загружает код Vue. Готовая разметка остаётся на экране.'],
    ['DOM', 'При гидратации Vue связывает готовую кнопку с обработчиком. Попробуйте нажать её.'],
  ],
}
const frame = computed(() => frames[mode.value][step.value])
watch([mode, step], () => { favorite.value = false })
</script>

<template>
  <section class="render-path" aria-label="Схема формирования страницы встречи">
    <VClickGap :size="phases.length" />
    <header class="mode-bar">
      <div class="switcher" role="group" aria-label="Режим формирования">
        <button v-for="name in modes" :key="name" type="button" :aria-pressed="mode === name" @click.stop="mode = name">{{ name }}</button>
      </div>
      <span>{{ serverRendering ? 'Шаблон выполняется на сервере' : 'Шаблон выполняется в браузере' }}</span>
    </header>

    <div class="scene">
      <div class="server">
        <header><span class="rack" aria-hidden="true">▰</span> Сервер</header>
        <div class="source"><span>Запись события</span><samp>room: 201</samp></div>
        <div class="document"><span>Фрагмент первого HTML</span><samp>{{ step ? documentCode : 'Подготовка ответа…' }}</samp></div>
      </div>
      <div class="channel" :class="{ incoming: step === 0, local: step === 3 }" aria-hidden="true">
        <svg viewBox="0 0 100 30" fill="none">
          <path d="M2 15H95m-7-6 7 6-7 6" stroke="currentColor" stroke-width="2"/>
          <circle :key="mode + step" class="packet" cx="48" cy="15" r="4" fill="currentColor"/>
        </svg>
        <b v-if="step === 3">В браузере</b>
        <samp v-else>{{ frame[0] }}</samp>
      </div>
      <div class="browser">
        <header><i aria-hidden="true"></i><samp>/events/frontend-meetup</samp></header>
        <div v-if="cardVisible" class="event">
          <strong>Frontend Meetup</strong>
          <span>Аудитория <b>201</b></span>
          <button type="button" :disabled="step !== 3" :aria-pressed="favorite" @click.stop="favorite = !favorite">{{ favorite ? 'В избранном' : 'В избранное' }}</button>
        </div>
        <div v-else class="empty">
          <span class="placeholder" aria-hidden="true"></span>
          {{ step ? 'Контейнер пока пуст' : 'Ожидаем документ' }}
        </div>
      </div>
    </div>

    <nav class="phases" aria-label="Этап формирования страницы">
      <button v-for="(phase, index) in phases" :key="phase" type="button" :aria-current="step === index ? 'step' : undefined" @click.stop="go(currentPage, index)">
        <span>{{ index + 1 }}</span>{{ phase }}
      </button>
    </nav>
    <p class="explanation" role="status">{{ frame[1] }}</p>
  </section>
</template>

<style scoped>
.render-path {
  --wire: color-mix(in srgb, var(--fg) 20%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: .85rem;
  width: 100%;
  color: var(--fg);
}
.mode-bar, .switcher, .server header, .browser header, .phases, .phases button { display: flex; align-items: center; }
.mode-bar { gap: 1rem; font-size: .88rem; }
.switcher { padding: .2rem; background: var(--surface-bg); border: 1px solid var(--wire); border-radius: 2rem; }
.render-path button { font: inherit; cursor: pointer; }
.switcher button { background: transparent; padding: .25rem .95rem; border-radius: 2rem; font-weight: 700; }
.switcher [aria-pressed="true"] { background: var(--fg); color: var(--surface-bg, white); }
.scene { display: grid; grid-template-columns: 1fr 6rem 1fr; align-items: center; }
.server, .browser { height: 11.6rem; overflow: hidden; border: 1px solid var(--wire); border-radius: .9rem; }
.server { background: #222f34; color: #fff8eb; padding: .8rem 1.15rem; }
.server header { gap: .55rem; font-size: 1rem; font-weight: 700; }
.rack { color: #ff9776; }
.source, .document { display: grid; gap: .2rem; margin-top: .55rem; }
.source span, .document span { color: #c6d3d4; font-size: .74rem; }
.source samp, .document samp { margin: 0; background: none; padding: 0; color: #ffe0ad; font: .87rem/1.35 var(--font-mono, monospace); }
.document samp { white-space: pre-wrap; color: #edf5f3; }
.channel { color: var(--accent); text-align: center; font: .7rem var(--font-mono, monospace); }
.channel svg { display: block; width: 100%; }
.incoming svg { transform: scaleX(-1); }
.local svg { opacity: .16; }
.local .packet { display: none; }
.browser { background: var(--surface-bg); box-shadow: 0 .4rem 1.1rem #3022180c; }
.browser header { height: 2rem; gap: .75rem; background: color-mix(in srgb, var(--fg) 4%, var(--surface-bg)); border-bottom: 1px solid var(--wire); padding: 0 .9rem; font: .76rem var(--font-mono, monospace); }
.browser header i { width: .43rem; height: .43rem; border-radius: 50%; background: var(--accent); }
.event, .empty { display: flex; height: 9.5rem; justify-content: center; flex-direction: column; align-items: flex-start; gap: .4rem; padding: 0 1.15rem; }
.event strong { font: 700 1.45rem var(--font-display); }
.event span { font-size: 1rem; }
.event button { padding: .24rem .75rem; border: 1px solid var(--wire); border-radius: .5rem; font-size: .78rem; }
.event button:disabled { opacity: .55; cursor: default; }
.event button[aria-pressed="true"] { border-color: var(--accent); }
.empty { color: var(--fg-dim); font-size: .85rem; }
.placeholder { border: 1px dashed var(--wire); border-radius: .5rem; height: 2.8rem; width: 85%; }
.phases { gap: .45rem; }
.phases button { gap: .45rem; flex: 1; padding: .35rem .65rem; border-bottom: 2px solid var(--wire); font-size: .85rem; }
.phases span { font-family: var(--font-mono); color: var(--fg-dim); }
.phases [aria-current] { border-color: var(--accent); font-weight: 700; }
.render-path .explanation { margin: 0; min-height: 2.5em; font-size: .94rem; line-height: 1.35; }
.render-path button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
@media (prefers-reduced-motion: no-preference) {
  .packet { animation: travel .55s ease-out both; }
  @keyframes travel { from { transform: translateX(-42px); } to { transform: translateX(36px); } }
}
</style>
