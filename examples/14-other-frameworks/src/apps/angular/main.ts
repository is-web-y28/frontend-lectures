import '@angular/compiler'
import { provideZonelessChangeDetection } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { MeetupFormComponent } from './MeetupFormComponent'

export async function mount(root: HTMLElement) {
  root.append(document.createElement('meetup-angular'))
  await bootstrapApplication(MeetupFormComponent, { providers: [provideZonelessChangeDetection()] })
}
