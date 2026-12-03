<script lang="ts">
  import { initialRows } from '../../shared/fixtures'
  import { makeDraft } from '../../shared/registrations'

  let name = $state('')
  let count = $state<number | undefined>(1)
  let rows = $state(initialRows())
  let status = $state('')
  const draft = $derived(makeDraft(name, count))

  function submit(event: SubmitEvent) {
    event.preventDefault()
    if (!draft) return
    rows = [...rows, { ...draft, id: crypto.randomUUID() }]
    status = 'Добавлена заявка: ' + draft.name
    name = ''
    count = 1
  }
</script>

<h1>Frontend Meetup · Svelte</h1>
<section class="card">
  <h2>Карточка события</h2>
  <form class="toolbar" onsubmit={submit}>
    <label class="field field-name">Имя
      <input bind:value={name} required>
    </label>
    <label class="field field-count">Число мест
      <input type="number" min="1" max="5" bind:value={count} required>
    </label>
    <button type="submit" disabled={!draft}>Добавить</button>
  </form>
</section>
<p class="status" role="status">{status}</p>
<h2>Локальные заявки</h2>
<ul class="rows">
  {#each rows as row (row.id)}
    <li>{row.name} · {row.count}</li>
  {/each}
</ul>
