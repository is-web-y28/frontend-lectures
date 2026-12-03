import { Component, computed, signal } from '@angular/core'
import { initialRows } from '../../shared/fixtures'
import { makeDraft } from '../../shared/registrations'

@Component({
  selector: 'meetup-angular',
  standalone: true,
  template: `
    <h1>Frontend Meetup · Angular</h1>
    <section class="card">
      <h2>Карточка события</h2>
      <form class="toolbar" (submit)="submit($event)">
        <label class="field field-name">Имя
          <input #nameField [value]="name()" (input)="name.set(nameField.value)" required>
        </label>
        <label class="field field-count">Число мест
          <input #countField type="number" min="1" max="5" [value]="count()"
            (input)="count.set(countField.valueAsNumber)" required>
        </label>
        <button type="submit" [disabled]="!draft()">Добавить</button>
      </form>
    </section>
    <p class="status" role="status">{{ status() }}</p>
    <h2>Локальные заявки</h2>
    <ul class="rows">
      @for (row of rows(); track row.id) {
        <li>{{ row.name }} · {{ row.count }}</li>
      }
    </ul>
  `,
})
export class MeetupFormComponent {
  readonly name = signal('')
  readonly count = signal(1)
  readonly draft = computed(() => makeDraft(this.name(), this.count()))
  readonly rows = signal(initialRows())
  readonly status = signal('')

  submit(event: Event) {
    event.preventDefault()
    const draft = this.draft()
    if (!draft) return
    const row = { ...draft, id: crypto.randomUUID() }
    this.rows.update(rows => [...rows, row])
    this.status.set('Добавлена заявка: ' + row.name)
    this.name.set('')
    this.count.set(1)
  }
}
